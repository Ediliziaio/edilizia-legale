import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import handshakeImg from "@/assets/handshake-trust.jpg";
import ELHeroBackdrop from "./ELHeroBackdrop";
import { PHONE_TEL, PHONE_DISPLAY } from "@/data/site";

interface ELFinalCTAProps {
  onOpenContact: () => void;
}

const ELFinalCTA = ({ onOpenContact }: ELFinalCTAProps) => {
  return (
    <section className="relative py-16 lg:py-20 bg-navy text-white overflow-hidden">
      <ELHeroBackdrop />
      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16 items-center">
          <div>
            <p className="text-gold uppercase tracking-widest text-sm font-semibold mb-3">Iniziamo dai documenti</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6 leading-tight">
              Prima di decidere se ti serve un avvocato, scopri in che termine sei.
            </h2>
            <p className="text-lg text-white/80 mb-4 leading-relaxed">
              Nel contenzioso edilizio i diritti scadono in silenzio: 60 giorni, un anno, 40 giorni. Mandaci quello
              che hai — contratto, preventivo, SAL, foto, messaggi — ed entro 48 ore lavorative ricevi tre risposte:
            </p>
            <ul className="text-white/85 mb-8 space-y-2">
              <li className="flex items-start gap-2.5"><span className="text-gold mt-1.5 text-xs">●</span> quali termini corrono nel tuo caso, e quanto tempo resta;</li>
              <li className="flex items-start gap-2.5"><span className="text-gold mt-1.5 text-xs">●</span> quali strade sono praticabili e quali sono già chiuse;</li>
              <li className="flex items-start gap-2.5"><span className="text-gold mt-1.5 text-xs">●</span> se conviene muoversi — o se la cosa più onesta è dirti di no.</li>
            </ul>

            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <Button
                onClick={onOpenContact}
                size="lg"
                className="bg-gold hover:bg-gold-dark text-navy font-semibold text-base h-12 px-7 w-full sm:w-auto animate-glow-pulse"
              >
                Richiedi l'analisi del caso
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <a href={`tel:${PHONE_TEL}`} className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-white/30 bg-transparent text-white hover:bg-white hover:text-navy font-semibold text-base h-12 px-7 w-full"
                >
                  <Phone className="mr-2 w-4 h-4" />
                  {PHONE_DISPLAY}
                </Button>
              </a>
            </div>

            <p className="text-sm text-white/60">
              La valutazione descrive il percorso possibile, non promette risultati: l'esito dipende sempre dai
              documenti e dalle circostanze del caso concreto.
            </p>
          </div>

          <div className="w-full max-lg:aspect-[2/1] max-lg:max-w-xl max-lg:mx-auto">
            <img
              src={handshakeImg}
              alt="Colloquio riservato con lo studio legale"
              loading="lazy"
              decoding="async"
              className="rounded-2xl w-full max-lg:h-full lg:aspect-[4/3] object-cover shadow-soft"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ELFinalCTA;
