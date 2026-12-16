import { loadArticle } from "./data/articlesContent";
import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { inject } from "@vercel/analytics";
import type { RouteRecord } from "vite-react-ssg";
import ELVerificationMeta from "@/components/ELVerificationMeta";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { articlesMeta } from "./data/articlesMeta";
import { faqEntries } from "./data/faq";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const fragment = window.location.hash.slice(1);
    const target = fragment && document.getElementById(fragment);
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
};

function RootLayout() {
  // Misurazione aggregata senza cookie (Vercel Web Analytics): niente banner,
  // niente profilazione — la cookie policy la dichiara comunque. Solo client:
  // durante il prerender window non esiste.
  useEffect(() => {
    inject();
  }, []);

  return (
    <>
      <ELVerificationMeta />
      {/* Salta la navigazione: obbligo di accessibilita' (WCAG 2.4.1), e su
          queste pagine il menu davanti al contenuto e' lungo. Invisibile
          finche' non riceve il fuoco da tastiera. */}
      <a
        href="#contenuto"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2.5 focus:text-white focus:font-semibold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-gold"
      >
        Vai al contenuto
      </a>
      <ScrollToTop />
      <Outlet />
    </>
  );
}

const loadTerritori = async () => ({ Component: (await import("./pages/Territori")).default });

export const routes: RouteRecord[] = [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Index /> },
      { path: "territori", lazy: loadTerritori },
      {
        path: "territori/:regione",
        lazy: loadTerritori,
        getStaticPaths: async () => (await import("./data/territori.json")).default.map(r => r.path),
      },
      {
        path: "territori/:regione/:citta",
        lazy: loadTerritori,
        getStaticPaths: async () => (await import("./data/territori.json")).default
          .flatMap(r => r.cities.map(c => c.path)).filter(path => path.startsWith("/territori/")),
      },
      { path: "imprese", lazy: async () => ({ Component: (await import("./pages/Imprese")).default }) },
      { path: "privati", lazy: async () => ({ Component: (await import("./pages/Privati")).default }) },
      { path: "studio", lazy: async () => ({ Component: (await import("./pages/Studio")).default }) },
      { path: "studio/conflitti-di-interesse", lazy: async () => ({ Component: (await import("./pages/ConflittiInteresse")).default }) },
      { path: "guide", lazy: async () => ({ Component: (await import("./pages/Guide")).default }) },
      {
        path: "guide/:slug",
        loader: loadArticle,
        lazy: () => import("./pages/Articolo").then((m) => ({ Component: m.default })),
        getStaticPaths: () => articlesMeta.map((a) => `/guide/${a.slug}`),
      },
      { path: "domande-frequenti", lazy: async () => ({ Component: (await import("./pages/DomandeFrequenti")).default }) },
      {
        path: "domande-frequenti/:slug",
        lazy: async () => ({ Component: (await import("./pages/DomandaSingola")).default }),
        getStaticPaths: () => faqEntries.map((f) => `/domande-frequenti/${f.slug}`),
      },
      { path: "contatti", lazy: async () => ({ Component: (await import("./pages/Contatti")).default }) },
      { path: "privacy", lazy: async () => ({ Component: (await import("./pages/Privacy")).default }) },
      { path: "cookie", lazy: async () => ({ Component: (await import("./pages/CookiePolicy")).default }) },
      { path: "note-legali", lazy: async () => ({ Component: (await import("./pages/NoteLegali")).default }) },
      // Prerenderizzata come /404: Vercel serve dist/404.html sui percorsi
      // sconosciuti, con status 404 corretto. Senza, il visitatore vedeva la
      // pagina di errore generica di Vercel invece di quella dello studio.
      { path: "404", element: <NotFound /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];
