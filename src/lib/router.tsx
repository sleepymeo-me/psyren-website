import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";

type RouterValue = {
  path: string;
  anchor: string;
  navigate: (to: string) => void;
};

const BASE_URL = import.meta.env.BASE_URL;
const BASE_PATH = new URL(BASE_URL, "https://psyren.invalid").pathname;
const BASE_PREFIX = BASE_PATH === "/" ? "" : BASE_PATH.replace(/\/$/, "");

const RouterCtx = createContext<RouterValue>({
  path: "/",
  anchor: "",
  navigate: () => {},
});

function normalizePath(pathname: string) {
  const path = pathname.replace(/\/index\.html$/i, "/").replace(/\/+$/, "");
  return path || "/";
}

function appUrl(to: string, origin = window.location.origin) {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(to)) {
    return new URL(to, origin);
  }

  // App links are written from the site root (e.g. /formats) but GitHub
  // project pages live below /<repository>/. Resolve them below Vite's base.
  const base = new URL(BASE_URL, origin);
  return new URL(to.replace(/^\/+/, ""), base);
}

function routePath(pathname: string) {
  let appPath = pathname;
  if (BASE_PREFIX && (appPath === BASE_PREFIX || appPath === `${BASE_PREFIX}/`)) {
    appPath = "/";
  } else if (BASE_PREFIX && appPath.startsWith(`${BASE_PREFIX}/`)) {
    appPath = appPath.slice(BASE_PREFIX.length);
  }
  return normalizePath(appPath);
}

function readLocation() {
  const { pathname, search, hash } = window.location;

  // Hash routes are retained for static hosts that cannot serve 404.html.
  if (hash.startsWith("#/")) {
    const [routeAndQuery, rawAnchor = ""] = hash.slice(1).split("#", 2);
    const route = routeAndQuery.split("?")[0] || "/";
    let anchor = rawAnchor;
    try {
      anchor = decodeURIComponent(anchor);
    } catch {
      // Keep the original fragment if it contains malformed percent escapes.
    }
    return { path: normalizePath(route), anchor, key: `${pathname}${search}${hash}` };
  }

  let anchor = hash.slice(1);
  try {
    anchor = decodeURIComponent(anchor);
  } catch {
    // Keep the original fragment if it contains malformed percent escapes.
  }

  return {
    path: routePath(pathname),
    anchor,
    key: `${pathname}${search}${hash}`,
  };
}

function scrollToLocation(anchor: string) {
  if (anchor) {
    const target = document.getElementById(anchor);
    if (target) {
      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
    }
    return;
  }

  window.scrollTo(0, 0);
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState(readLocation);

  useEffect(() => {
    const syncLocation = () => setLocation(readLocation());
    window.addEventListener("popstate", syncLocation);
    window.addEventListener("hashchange", syncLocation);
    return () => {
      window.removeEventListener("popstate", syncLocation);
      window.removeEventListener("hashchange", syncLocation);
    };
  }, []);

  useEffect(() => {
    // Wait until the destination page has rendered before looking up its anchor.
    const frame = window.requestAnimationFrame(() => scrollToLocation(location.anchor));
    return () => window.cancelAnimationFrame(frame);
  }, [location.key, location.path, location.anchor]);

  const navigate = useCallback((to: string) => {
    const target = appUrl(to);
    if (target.origin !== window.location.origin) {
      window.location.assign(target.href);
      return;
    }

    const nextUrl = `${target.pathname}${target.search}${target.hash}`;
    try {
      window.history.pushState({}, "", nextUrl);
      setLocation(readLocation());
    } catch {
      // Fallback for file:// hosting and static servers without History API support.
      const route = routePath(target.pathname);
      window.location.hash = `#${route}${target.search}${target.hash}`;
    }
  }, []);

  return (
    <RouterCtx.Provider value={{ path: location.path, anchor: location.anchor, navigate }}>
      {children}
    </RouterCtx.Provider>
  );
}

export const useRouter = () => useContext(RouterCtx);

export function Link({
  to,
  children,
  onClick,
  target,
  download,
  ...rest
}: { to: string; children: ReactNode } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { navigate } = useRouter();
  const href = appUrl(to).href;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      target === "_blank" ||
      download !== undefined
    ) {
      return;
    }

    const destination = appUrl(to);
    if (destination.origin !== window.location.origin) return;

    event.preventDefault();
    navigate(to);
  };

  return (
    <a href={href} target={target} download={download} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
