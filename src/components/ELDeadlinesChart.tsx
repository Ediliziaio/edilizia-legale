import { Link } from "react-router-dom";
import Reveal from "@/components/Reveal";
import { ArrowRight, Hourglass } from "lucide-react";

const deadlines = [
  { label: "Denuncia vizi nella vendita", giorni: 8, norma: "art. 1495 c.c." },
  { label: "DURC: regolarizzazione dal preavviso", giorni: 15, norma: "DM 30/1/2015" },
  { label: "Opposizione a decreto ingiuntivo", giorni: 40, norma: "art. 645 c.p.c." },
  { label: "Denuncia vizi nell'appalto", giorni: 60, norma: "art. 1667 c.c." },
  { label: "Denuncia gravi difetti (dalla scoperta)", giorni: 365, norma: "art. 1669 c.c." },
];

const ELDeadlinesChart = () => (
  <section className="py-16 lg:py-24 bg-muted/40">
    <div className="container mx-auto px-4">
      <div className="grid lg:grid-cols-[1fr_1.3fr] gap-10 lg:gap-14 items-center max-w-6xl mx-auto">
        <Reveal>
          <div>
            <p className="text-gold-dark uppercase tracking-widest text-sm font-semibold mb-3 flex items-center gap-2">
              <Hourglass className="w-4 h-4" /> I termini che corrono
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-navy mb-5 leading-tight">
              Quali date contano per il tuo caso?
            </h2>
            <p className="text-foreground/70 text-lg leading-relaxed mb-6">
              Ricostruiamo insieme quando hai ricevuto un atto, scoperto il difetto o segnalato il problema. Sono le prime date che cerchiamo nel fascicolo.
            </p>
            <Link
              to="/domande-frequenti"
              className="inline-flex items-center gap-2 text-navy font-semibold hover:text-gold-dark"
            >
              Verifica il tuo termine nelle domande frequenti <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={150} direction="right">
          <div className="bg-white rounded-2xl border border-border shadow-card p-5 lg:p-7">
            <ul className="space-y-5">
              {deadlines.map(({ label, giorni, norma }) => (
                <li key={label}>
                  <div className="flex items-start justify-between gap-3 text-navy font-semibold text-sm">
                    <span>{label}</span><span className="shrink-0">{giorni} giorni</span>
                  </div>
                  <p className="text-xs text-foreground/75">{norma}</p>
                  <div aria-hidden className="mt-2 h-2 rounded-full bg-muted">
                    <div className="h-full rounded-full bg-navy-light" style={{ width: `${100 * giorni / 365}%` }} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="text-xs text-foreground/75 mt-4 leading-relaxed">
              I termini decorrono da eventi diversi (scoperta, notifica,
              preavviso): la qualificazione esatta va verificata sul caso concreto.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default ELDeadlinesChart;
