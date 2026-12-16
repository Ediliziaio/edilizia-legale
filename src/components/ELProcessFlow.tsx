import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";

const steps = [
  {
    title: "Il fascicolo",
    desc: "Mettiamo in ordine contratto, preventivi, stati di avanzamento, fotografie e messaggi. Ricostruiamo quando sono iniziati i lavori e dove è nato il disaccordo.",
    photo: "/images/guide/foto-difetti-ristrutturazione-fascicolo-cover.webp",
  },
  {
    title: "Le date e i documenti",
    desc: "Confrontiamo consegna, contestazioni e risposte. Verifichiamo le scadenze del caso e gli eventuali conflitti di interesse.",
    photo: "/images/sito/home-metodo.webp",
  },
  {
    title: "La scelta e i costi",
    desc: "Confrontiamo le strade possibili e ti presentiamo un preventivo scritto prima dell’incarico. Valutiamo anche quando conviene evitare una causa.",
    photo: "/images/guide/contratto-appalto-impresa-cover.webp",
  },
  {
    title: "Gli aggiornamenti",
    desc: "Seguiamo le comunicazioni, gli eventuali sopralluoghi e il procedimento concordato. A ogni passaggio ti spieghiamo cosa è cambiato e quali decisioni restano da prendere.",
    photo: "/images/sito/contatti-studio.webp",
  },
];

export default function ELProcessFlow() {
  const [index, setIndex] = useState(0);
  const step = steps[index];
  const [lastPhoto, setLastPhoto] = useState(steps[0].photo);
  return (
    <section className="process-story bg-[#102339] py-12 md:py-20 text-white" aria-label="Come lavoriamo">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="text-xs font-bold tracking-[.18em] uppercase text-gold">Il metodo dello studio</p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mt-4 mb-8">
            Dalle carte di cantiere alle decisioni.
          </h2>
        </Reveal>
        <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-14 items-center">
          <div className="step-photo relative overflow-hidden rounded-xl bg-navy aspect-[2/1] lg:aspect-[5/4]">
            {/* Keep the last frame visible until the incoming photo has decoded. */}
            {lastPhoto && lastPhoto !== step.photo && (
              <img src={lastPhoto} alt="" className="absolute inset-0 size-full object-cover" />
            )}
            <img
              key={step.photo}
              onAnimationEnd={() => setLastPhoto(step.photo)}
              src={step.photo}
              alt=""
              loading="lazy"
              decoding="async"
              className="relative size-full object-cover"
              onLoad={(event) => event.currentTarget.classList.add("scene-change")}
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 to-transparent p-4 md:p-6 pt-10">
              <span className="text-sm tracking-widest tabular-nums" aria-hidden>
                0{index + 1} / 04
              </span>
              <div className="flex gap-2">
                {[-1, 1].map((delta) => (
                  <button
                    key={delta}
                    type="button"
                    className="grid place-items-center size-11 bg-white text-navy rounded-full hover:bg-gold focus-visible:ring-4 ring-gold"
                    aria-label={delta < 0 ? "Fase precedente" : "Fase successiva"}
                    onClick={() => setIndex((i) => (i + delta + steps.length) % steps.length)}
                  >
                    {delta < 0 ? <ChevronLeft /> : <ChevronRight />}
                  </button>
                ))}
              </div>
            </div>
            <div aria-hidden className="absolute bottom-0 inset-x-0 h-1 bg-white/25">
              <div
                className="h-full origin-left bg-gold motion-safe:transition-transform duration-500"
                style={{ transform: `scaleX(${(index + 1) / steps.length})` }}
              />
            </div>
          </div>
          <div>
            {steps.map((s, i) => (
              <div key={s.title} className="border-t border-white/20 last:border-b">
                <h3>
                  <button
                    type="button"
                    aria-pressed={i === index}
                    onClick={() => setIndex(i)}
                    className="flex w-full items-center gap-4 py-4 text-left text-lg md:text-xl font-bold hover:text-gold aria-pressed:text-gold"
                  >
                    <span className="text-sm tabular-nums font-normal">0{i + 1}</span> {s.title}
                  </button>
                </h3>
                <p hidden={i !== index} className="step-body pl-8 pb-5 text-white/85 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
            <span className="sr-only" aria-live="polite">
              {step.title}. {step.desc}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
