import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Building2, House } from "lucide-react";

const doors = [
  {
    icon: Building2,
    title: "Sono un’impresa",
    detail: "Appalti, varianti e crediti da recuperare",
    href: "/imprese",
    photo: "/images/sito/imprese-banda.webp",
  },
  {
    icon: House,
    title: "Sono un privato",
    detail: "Lavori incompiuti, difetti e costi extra",
    href: "/privati",
    photo: "/images/sito/privati-banda.webp",
  },
];

export default function ELHero() {
  const [scene, setScene] = useState("");
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <div className="construction-shade absolute inset-0 -z-10" />
      <div className="construction-layout container mx-auto px-5 py-7 md:py-12 lg:py-16 xl:py-20">
        <p className="flex items-center gap-3 text-gold text-xs font-bold uppercase tracking-[.16em]">
          <span className="gold-stroke w-9 h-0.5 bg-current" /> Diritto dell’edilizia
        </p>
        <h1 className="mt-5 text-[clamp(2rem,5vw,4.75rem)] font-bold tracking-tight leading-[1.06]">
          Lavori non pagati.
          <br />
          <span className="text-gold">O pagati e mai finiti.</span>
        </h1>
        <div className="construction-scene" aria-hidden>
          <img src="/images/guide/sal-non-pagato-cover.webp" alt="" {...{ fetchpriority: "high" }} />
          {scene && <img key={scene} src={scene} alt="" className="scene-change" />}
          <svg viewBox="0 0 500 450" fill="none" stroke="currentColor">
            <path
              pathLength="1"
              d="M25 391H485 M69 419V54 M27 165L250 55L476 165 M250 16V405 M431 421V56 M69 391V145L250 55L431 145V391 M69 239L250 183L431 239 M69 324L250 299L431 324 M139 390V290L201 278V390 M306 164L380 194V243L306 222Z M306 280L380 298V350L306 340Z"
            />
            <path
              pathLength="1"
              d="M57 32H443 M65 38L74 26 M426 38L435 26 M460 142V405 M454 159L466 150 M454 396L466 387"
            />
          </svg>
        </div>
        <p className="mt-5 max-w-xl text-base md:text-xl leading-relaxed text-white/90">
          Assistiamo imprese e privati nelle controversie di cantiere. Partiamo dal contratto, dai pagamenti e
          dalle comunicazioni tra le parti.
        </p>
        <div className="mt-8 md:mt-12 grid sm:grid-cols-2 max-w-4xl gap-3 md:gap-5">
          {doors.map(({ icon: Icon, title, detail, href, photo }) => (
            <Link
              key={href}
              to={href}
              onMouseEnter={() => setScene(photo)}
              onMouseLeave={() => setScene("")}
              onFocus={() => setScene(photo)}
              onBlur={() => setScene("")}
              className="scene-link group flex gap-3 md:gap-4 items-center bg-white text-navy rounded-xl p-4 md:p-6 hover:bg-gold-light focus-visible:outline focus-visible:outline-4 focus-visible:outline-gold focus-visible:outline-offset-4"
            >
              <Icon className="shrink-0 size-6 md:size-8" aria-hidden />
              <div className="grow">
                <h2 className="text-xl md:text-2xl font-bold">{title}</h2>
                <p className="mt-1 text-sm text-navy/85">{detail}</p>
              </div>
              <ArrowRight
                className="size-5 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
