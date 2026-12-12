import { createContext, useContext, useEffect, useState, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from "react";

/**
 * Tiny dependency-free router.
 * - Clean URLs via the History API (e.g. /privacy-policy, /terms)
 * - Also understands hash URLs (#/privacy-policy) as a hosting fallback
 */
const RouterCtx = createContext<{ path: string; navigate: (to: string) => void }>({ path: "/", navigate: () => {} });

function readPath() {
  const h = window.location.hash;
  if (h.startsWith("#/")) return h.slice(1).split("?")[0] || "/";
  const p = window.location.pathname.replace(/\/index\.html$/, "/").replace(/\/+$/, "");
  return p || "/";
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(readPath);

  useEffect(() => {
    const on = () => setPath(readPath());
    window.addEventListener("popstate", on);
    window.addEventListener("hashchange", on);
    return () => { window.removeEventListener("popstate", on); window.removeEventListener("hashchange", on); };
  }, []);

  const navigate = (to: string) => {
    const [p, anchor] = to.split("#");
    try {
      window.history.pushState({}, "", p);
    } catch {
      window.location.hash = "#" + p;
    }
    setPath(p || "/");
    if (anchor) {
      requestAnimationFrame(() => setTimeout(() => document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth" }), 60));
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  };

  return <RouterCtx.Provider value={{ path, navigate }}>{children}</RouterCtx.Provider>;
}

export const useRouter = () => useContext(RouterCtx);

export function Link({ to, children, onClick, ...rest }: { to: string; children: ReactNode } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { navigate } = useRouter();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    navigate(to);
  };
  return <a href={to} onClick={handle} {...rest}>{children}</a>;
}
