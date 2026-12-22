import { ArrowUpRight, MapPin } from "lucide-react";
import Button from "@/components/ui/Button";
import EditorialImage from "@/components/ui/EditorialImage";
import { photos } from "@/data/photos";
import { siteConfig } from "@/config/siteConfig";
import SilkPreview from "@/components/ui/SilkPreview";

export default function LocalSection() {
  return (
    <section className="editorial-section local-section" aria-labelledby="atencion-local">
      <div className="site-shell">
        <div className="local-intro">
          <div className="section-intro section-intro-inline">
            <h2 id="atencion-local">Atención en Tingo María</h2>
            <p>Consulta qué opciones de financiamiento con respaldo inmobiliario evaluamos en Leoncio Prado.</p>
          </div>
          <Button href="/prestamos-garantia-hipotecaria-tingo-maria#inicio-tingo-maria" variant="outline" icon={<ArrowUpRight size={18} />}>
            Ver préstamos en Tingo María
          </Button>
        </div>
        <figure className="local-panorama" data-editorial-reveal>
          <SilkPreview><EditorialImage photo={photos.tingoMaria} className="local-photo" sizes="(min-width: 1440px) 1280px, 94vw" /></SilkPreview>
          <figcaption><MapPin size={17} aria-hidden="true" /> {siteConfig.address}</figcaption>
        </figure>
      </div>
    </section>
  );
}
