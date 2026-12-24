import { cityImage } from "@/data/cityImages";
import { CityHero, CityCards, Nearby } from "@/components/CityViews";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import SEO from "@/components/SEO";
import Header from "@/components/ELHeader";
import Footer from "@/components/ELFooter";
import Contact from "@/components/ELContactModal";
import { articlesMeta } from "@/data/articlesMeta";
import regions from "@/data/territori.json";
import cittaIndicizzabili from "@/data/cittaIndicizzabili.json";
import NotFound from "./NotFound";

const site = "https://www.edilizialegale.it";
const root = "/territori";
const label = "Edilizia Legale";
const service = "Avvocato per appalti ed edilizia";
const guideBase = "/guide/";
const guideTitle = (slug: string) =>
  articlesMeta.find((article) => article.slug === slug)?.title ?? "Leggi la guida";
const card =
  "flex justify-between items-center gap-3 p-4 border border-border rounded-xl bg-white hover:border-navy text-navy font-semibold";

type Region = (typeof regions)[number];
type City = Omit<Region["cities"][number], "office"> & { office?: string };

function Documents({ city, region }: { city: City; region: Region }) {
  const [ready, setReady] = useState<string[]>([]);
  const total = city.documents.length;
  function saveList() {
    const lines = [
      label + " · " + city.name,
      city.title,
      city.scenario,
      "",
      ...city.documents.map((item) => (ready.includes(item) ? "[x] " : "[ ] ") + item),
      "",
      city.body,
      "",
      "Comune di " + city.name + " · ISTAT " + city.istat + " · Codice catastale " + city.cadastre,
      ...(city.office ? ["Voce da cercare nel portale comunale · " + city.office] : []),
      region.municipalities.find((m) => m.name === city.name)?.url,
      "Guida · " + site + guideBase + city.guide,
      site + city.path,
    ];
    const a = document.createElement("a");
    a.download = "documenti-" + city.photo.slug + ".txt";
    a.href = "data:text/plain;charset=utf-8," + encodeURIComponent(lines.join("\n"));
    a.click();
  }
  return (
    <div className="rounded-xl border bg-muted/40 p-5 text-navy">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-bold text-lg">Documenti per questo esempio</h3>
        <span role="status" className="text-sm font-bold whitespace-nowrap">
          {ready.length} di {total}
        </span>
      </div>
      <div aria-hidden className="my-3 h-1 bg-navy/10 rounded-full">
        <div
          className="bg-gold h-full rounded-full origin-left motion-safe:transition-transform"
          style={{ transform: "scaleX(" + ready.length / total + ")" }}
        />
      </div>
      <div className="divide-y">
        {city.documents.map((item) => (
          <label key={item} className="cursor-pointer flex items-center gap-3 min-h-12 py-3">
            <input
              type="checkbox"
              className="size-5 shrink-0 accent-navy"
              checked={ready.includes(item)}
              onChange={(e) =>
                setReady(e.target.checked ? [...ready, item] : ready.filter((x) => x !== item))
              }
            />
            {item}
          </label>
        ))}
      </div>
      <button
        type="button"
        className="mt-3 flex items-center gap-2 font-semibold underline underline-offset-4 py-2"
        onClick={saveList}
      >
        <Download size={18} aria-hidden />
        Scarica la lista (.txt)
      </button>
      <p className="text-xs">Le spunte restano su questa pagina. Scarica la lista per conservarle.</p>
    </div>
  );
}

export function CityCase({ region, city }: { region: Region; city: City }) {
  return (
    <section className="space-y-4">
      <p className="text-sm font-bold text-navy uppercase tracking-widest">Esempio pratico · {city.name}</p>
      <h2 className="text-2xl md:text-3xl font-bold text-navy">{city.title}</h2>
      <p className="leading-relaxed text-lg">{city.body}</p>
      <Documents key={city.path} city={city} region={region} />
      <Link to={guideBase + city.guide} className={card}>
        {guideTitle(city.guide)} <ArrowRight aria-hidden className="shrink-0 size-5" />
      </Link>
      <Link to={region.path} className="inline-block py-2 font-semibold underline underline-offset-4">
        Tutti i percorsi in {region.name}
      </Link>
    </section>
  );
}

const services: Record<string, [string, string]> = {
  Torino: [
    "EdificaTO · Consulta i fascicoli edilizi",
    "https://www.comune.torino.it/servizi/consultazione-elenco-dei-fascicoli-edilizi-sistema-edificato",
  ],
  Napoli: [
    "Edilizia privata · Servizi online",
    "https://servizionline.comune.napoli.it/web/napoli/edilizia-privata",
  ],
  Milano: [
    "Sportello unico edilizia · Contatti",
    "https://www.comune.milano.it/servizi/edilizia/sportello-unico-edilizia-sue-ufficio-relazioni-con-il-pubblico-urp-",
  ],
};
export function Municipalities({ region, city }: { region: Region; city?: City }) {
  const [query, setQuery] = useState("");
  const entries = region.municipalities.filter((item) =>
    city ? item.name === city.name : item.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <section className="bg-muted/50 border rounded-xl p-5 space-y-4 self-start">
      <h2 className="text-xl font-bold text-navy">{city ? "Comune di " + city.name : "Portali comunali"}</h2>
      {city && (
        <>
          <dl className="flex flex-wrap gap-5 text-sm">
            {[
              ["Codice catastale", city.cadastre],
              ["Codice ISTAT", city.istat],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd className="font-bold text-lg text-navy">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="text-sm">
            Usa questi codici per riconoscere il Comune del cantiere nei documenti che riportano un
            identificativo territoriale.
          </p>
        </>
      )}
      <p className="text-sm leading-relaxed">
        Per cercare una pratica, parti dal Comune in cui si trova il cantiere. Cerca sul portale lo sportello
        edilizia o la sezione di accesso agli atti. Annota indirizzo e numero di protocollo, se disponibile.
      </p>
      {city?.office && (
        <div className="bg-white border-l-4 border-gold p-4 text-sm">
          <p className="font-semibold text-navy">Edilizia e urbanistica</p>
          <p className="my-1">Sul sito del Comune cerca la voce</p>
          <p className="text-base font-bold text-navy [overflow-wrap:anywhere]">{city.office}</p>
          <a
            href="https://indicepa.gov.it/ipa-dati/dataset/unita-organizzative"
            className="inline-block text-xs mt-2 underline"
          >
            AgID · Unità organizzative (CC BY 4.0)
          </a>
        </div>
      )}
      {city && services[city.name] && (
        <a href={services[city.name][1]} className={card}>
          {services[city.name][0]}
          <ArrowUpRight aria-hidden className="shrink-0 size-4" />
        </a>
      )}
      {!city && region.municipalities.length > 4 && (
        <label className="block text-sm font-semibold">
          Cerca il Comune
          <input
            type="search"
            className="block mt-2 border rounded-lg w-full px-3 py-3 bg-white"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      )}
      <ul className="divide-y">
        {entries.map((item) => (
          <li key={item.name}>
            <a
              className="flex items-center justify-between py-3 font-semibold text-navy hover:underline"
              href={item.url}
            >
              {item.name} <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </li>
        ))}
      </ul>
      {!entries.length && <p role="status">Comune non in elenco. Puoi comunque contattare lo studio.</p>}
      <p className="text-xs leading-relaxed">
        Codici territoriali da{" "}
        <a
          href="https://www.istat.it/classificazione/codici-dei-comuni-delle-province-e-delle-regioni/"
          className="underline"
        >
          ISTAT
        </a>
        . Portali comunali da{" "}
        <a className="underline" href="https://indicepa.gov.it/ipa-dati/dataset/enti">
          AgID · Indice PA, Enti
        </a>{" "}
        (CC BY 4.0). Selezione di dicembre 2026.
      </p>
    </section>
  );
}

function CapitalIndex() {
  const count = regions.reduce((sum, r) => sum + r.cities.filter((c) => c.capital).length, 0);
  return (
    <details className="rounded-xl border bg-muted/40 mb-8 text-navy">
      <summary className="p-5 font-bold cursor-pointer">Tutti i capoluoghi per regione ({count})</summary>
      <div className="px-5 pb-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {regions
          .slice()
          .sort((a, b) => a.name.localeCompare(b.name, "it"))
          .map((r) => (
            <div key={r.path}>
              <h3 className="font-bold mb-1">{r.name}</h3>
              <div className="flex flex-wrap gap-x-4">
                {r.cities
                  .filter((c) => c.capital)
                  .sort((a, b) => a.name.localeCompare(b.name, "it"))
                  .map((c) => (
                    <Link className="py-2 underline underline-offset-4" to={c.path} key={c.path}>
                      {c.name}
                    </Link>
                  ))}
              </div>
            </div>
          ))}
      </div>
      <p className="px-5 pb-5 text-sm">
        Elenco basato sulla{" "}
        <a
          href="https://www.istat.it/classificazione/codici-dei-comuni-delle-province-e-delle-regioni/"
          className="underline"
        >
          classificazione ISTAT dei comuni
        </a>
        .
      </p>
    </details>
  );
}
export default function Territori() {
  const path = useLocation().pathname.replace(/\/$/, "");
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const region = regions.find((r) => path === r.path || path.startsWith(r.path + "/"));
  const city = region?.cities.find((c) => c.path === path);
  if (path !== root && (!region || (!city && region.path !== path))) return <NotFound />;

  const normalize = (text: string) =>
    text
      .normalize("NFD")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  const term = normalize(search);
  const words = search.split(/\s+/).map(normalize).filter(Boolean);
  const matches = term
    ? regions
        .flatMap((r) =>
          r.municipalities.flatMap((m) => {
            const c = r.cities.find((c) => c.name === m.name);
            const location = [m.name, r.name, c?.province, c?.cadastre, c?.istat].map((v) =>
              normalize(v ?? ""),
            );
            const topic = [
              c?.title,
              c?.scenario,
              c?.body,
              c && "office" in c ? c.office : "",
              ...(c?.documents ?? []),
            ]
              .join(" ")
              .split(/\s+/)
              .map(normalize);
            return words.every((w) => {
              if (location.some((v) => v.includes(w))) return true;
              // Cerca anche le forme singolari e plurali regolari, per esempio trattenuta e trattenute.
              const stem = w.length >= 6 ? w.replace(/[aeio]$/, "") : w;
              return topic.some((v) => v.startsWith(stem));
            })
              ? [{ name: m.name, region: r.name, path: c?.path ?? r.path, title: c?.title }]
              : [];
          }),
        )
        .sort((a, b) => Number(normalize(b.name) === term) - Number(normalize(a.name) === term))
    : [];
  const area = city ?? region;
  const place = city ?? region?.cities[0];
  const image = place ? cityImage(site, place) : undefined;
  const heading = city
    ? `${service} ${city.name === "L’Aquila" ? "all’Aquila" : city.name === "La Spezia" ? "alla Spezia" : (/^a/i.test(city.name) ? "ad " : "a ") + city.name}`
    : region
      ? `${service} in ${region.name}`
      : "Assistenza legale per cantieri in tutta Italia";
  const description = city
    ? `${city.scenario} Documenti per il colloquio e riferimenti del Comune di ${city.name}.`
    : area
      ? `${heading}. ${area.title}. Documenti per il primo colloquio, guide e riferimenti comunali.`
      : "Scegli la regione del cantiere. Trovi esempi per imprese e privati, documenti da preparare e portali comunali in tutte le 20 regioni italiane.";
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Territori", path: root },
  ];
  if (region) crumbs.push(region);
  if (city) crumbs.push(city);
  const canonical = site + path;
  // Le schede città hanno poche righe proprie e Google non le mostrava: restano
  // online e collegate, ma si indicizzano solo quelle in cittaIndicizzabili.json
  // (lo stesso elenco decide la sitemap). Per riaprirne una, prima un testo locale.
  const soloConsultazione = !!city && !(cittaIndicizzabili as string[]).includes(city.path);
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: site + c.path,
    })),
  };
  return (
    <>
      <SEO
        title={heading + " | " + label}
        description={description}
        canonical={canonical}
        robots={soloConsultazione ? "noindex, follow" : undefined}
        image={image?.contentUrl}
        jsonLd={[
          schema,
          {
            "@context": "https://schema.org",
            "@type": area ? "Service" : "CollectionPage",
            name: heading,
            url: canonical,
            description,
            ...(area && {
              image,
              provider: { "@id": site + "/#studio" },
              areaServed: {
                "@type": city ? "City" : "AdministrativeArea",
                name: area.name,
                ...(city && {
                  identifier: { "@type": "PropertyValue", propertyID: "ISTAT", value: city.istat },
                }),
                containedInPlace: city
                  ? {
                      "@type": "AdministrativeArea",
                      name: city.province,
                      containedInPlace: {
                        "@type": "AdministrativeArea",
                        name: region?.name,
                        containedInPlace: { "@type": "Country", name: "Italia" },
                      },
                    }
                  : { "@type": "Country", name: "Italia" },
              },
            }),
          },
        ]}
      />
      <Header onOpenContact={() => setOpen(true)} />
      <main id="contenuto">
        <CityHero key={path} place={place}>
          <nav aria-label="Percorso" className="flex flex-wrap gap-2 text-sm mb-6">
            {crumbs.map((c, i) =>
              i === crumbs.length - 1 ? (
                <span key={c.path} aria-current="page">
                  {c.name}
                </span>
              ) : (
                <span key={c.path}>
                  <Link className="underline underline-offset-4" to={c.path}>
                    {c.name}
                  </Link>{" "}
                  /
                </span>
              ),
            )}
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight max-w-3xl">{heading}</h1>
          <p className="mt-5 max-w-2xl text-lg text-white/90">
            {city ? (
              <>
                {city.scenario}{" "}
                <span className="block text-base mt-2 text-white/85">
                  Seguiamo cantieri in tutta Italia, anche a distanza.
                </span>
              </>
            ) : area ? (
              "Seguiamo imprese e privati in tutta Italia, anche a distanza. Per il primo confronto indica il Comune del cantiere, il tuo ruolo e la fase dei lavori."
            ) : (
              description
            )}
          </p>
          <button
            onClick={() => setOpen(true)}
            className="mt-6 px-5 py-3 bg-gold text-navy rounded-lg font-bold hover:bg-gold-light"
          >
            Richiedi l’analisi del caso
          </button>
        </CityHero>
        <div className="max-w-6xl mx-auto px-5 py-10 md:py-14">
          {!region ? (
            <section>
              <label className="block text-lg font-bold text-navy mb-6">
                Cerca per città, provincia, codice o problema
                <input
                  type="search"
                  className="block rounded-lg px-4 py-3 border border-navy/40 mt-2 w-full max-w-xl text-base font-normal"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Es. Matera, L219, infiltrazioni"
                />
              </label>
              {term && (
                <div className="mb-8">
                  <p role="status" className="mb-3">
                    {matches.length
                      ? `Località trovate · ${matches.length}`
                      : "Nessun risultato. Prova con il nome del Comune o una sola parola."}
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {matches.map((m) => (
                      <Link key={m.name} to={m.path} className={card}>
                        <span>
                          {m.name} · {m.region}
                          <span className="block text-sm mt-1 font-normal">
                            {m.title ?? "Portali comunali della regione"}
                          </span>
                        </span>
                        <ArrowRight aria-hidden className="size-4 shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              <CapitalIndex />
              <h2 className="text-2xl font-bold text-navy mb-6">Scegli una regione</h2>
              <CityCards entries={regions} />
            </section>
          ) : (
            <div className="grid lg:grid-cols-[1.7fr_1fr] gap-10">
              <div className="min-w-0 space-y-8">
                {city ? (
                  <CityCase region={region} city={city} />
                ) : (
                  <section className="space-y-4">
                    <h2 className="text-3xl font-bold text-navy">{region.title}</h2>
                    <p className="text-lg leading-relaxed">{region.body}</p>
                    <p className="border-l-4 border-gold pl-4 font-semibold text-navy">{region.question}</p>
                    <Link className={card} to={guideBase + region.guide}>
                      {guideTitle(region.guide)} <ArrowRight aria-hidden className="shrink-0 size-5" />
                    </Link>
                    <Link className={card} to={guideBase + region.second}>
                      {guideTitle(region.second)} <ArrowRight aria-hidden className="shrink-0 size-5" />
                    </Link>
                  </section>
                )}
                {!city && (
                  <section>
                    <h2 className="text-2xl font-bold text-navy mb-4">Percorsi in {region.name}</h2>
                    <CityCards compact entries={region.cities} />
                  </section>
                )}
                <Link to={root} className="inline-block underline font-semibold text-navy">
                  Tutte le regioni in elenco
                </Link>
              </div>
              <Municipalities key={path} region={region} city={city} />
            </div>
          )}
          {city && <Nearby city={city} />}
        </div>
      </main>
      <Footer />
      <Contact isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}
