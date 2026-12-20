import { useEffect } from "react";
import { Layout } from "./components/Layout";
import { CatMark } from "./components/Logo";
import { GhostButton } from "./components/ui";
import { RouterProvider, useRouter } from "./lib/router";
import { META, SITE } from "./lib/site";
import Home from "./pages/Home";
import Formats from "./pages/Formats";
import Releases from "./pages/Releases";
import Faq from "./pages/Faq";
import Support from "./pages/Support";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import DataSafety from "./pages/DataSafety";
import Attributions from "./pages/Attributions";
import HtmlMagic from "./pages/HtmlMagic";

const ROUTES: Record<string, () => React.ReactElement> = {
  "/": Home,
  "/formats": Formats,
  "/releases": Releases,
  "/faq": Faq,
  "/support": Support,
  "/privacy-policy": Privacy,
  "/privacy": Privacy,
  "/terms": Terms,
  "/data-safety": DataSafety,
  "/attributions": Attributions,
  "/html-magic": HtmlMagic,
};

function NotFound() {
  return (
    <section className="min-h-[80vh] grid place-items-center px-6 pt-32 text-center">
      <div>
        <CatMark className="w-28 h-28 mx-auto text-white/80 floaty" />
        <h1 className="mt-8 text-5xl font-semibold text-white">404 — Still sleeping.</h1>
        <p className="mt-4 text-zinc-400">This page curled up somewhere we can't find.</p>
        <div className="mt-8"><GhostButton to="/">Back home</GhostButton></div>
      </div>
    </section>
  );
}

function setMeta(sel: string, attr: string, val: string) {
  let el = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(sel);
  if (!el) return;
  el.setAttribute(attr, val);
}

function Routes() {
  const { path } = useRouter();
  const Page = ROUTES[path] ?? NotFound;

  useEffect(() => {
    const canonicalPath = path === "/privacy" ? "/privacy-policy" : path;
    const meta = META[path] ?? { title: "Page not found — Psyren", description: META["/"].description };
    const url = SITE.domain + (canonicalPath === "/" ? "/" : canonicalPath);

    document.title = meta.title;
    setMeta('meta[name="description"]', "content", meta.description);
    setMeta('meta[property="og:title"]', "content", meta.title);
    setMeta('meta[property="og:description"]', "content", meta.description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[name="twitter:title"]', "content", meta.title);
    setMeta('meta[name="twitter:description"]', "content", meta.description);
    setMeta('link[rel="canonical"]', "href", url);
  }, [path]);

  return <Layout><Page key={path} /></Layout>;
}

export default function App() {
  return (
    <RouterProvider>
      <Routes />
    </RouterProvider>
  );
}
