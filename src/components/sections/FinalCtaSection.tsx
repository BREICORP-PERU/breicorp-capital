import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import Button from "@/components/ui/Button";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { siteConfig, whatsappHref } from "@/config/siteConfig";

export default function OfficeLocationSection() {
  const { address, contact: { officeHours }, officeMap } = siteConfig;
  const visitUrl = whatsappHref("Hola BREICORP CAPITAL, quisiera coordinar una visita a su oficina en Tingo María.");

  return (
    <section id="contacto" className="office-location" aria-labelledby="office-location-title">
      <div className="site-shell office-location-grid">
        <div className="office-location-copy">
          <div className="section-intro section-intro-inline">
            <h2 id="office-location-title">Visítanos en Tingo María</h2>
          </div>
          <dl className="office-location-details">
            <div>
              <dt><MapPin size={20} aria-hidden="true" /> Dirección</dt>
              <dd><address>{address}</address></dd>
            </div>
            <div>
              <dt><Clock size={20} aria-hidden="true" /> Horario de atención</dt>
              <dd>
                <ul className="office-location-hours">
                  <li><span>Lunes a viernes</span><span>{officeHours.weekdays}</span></li>
                  <li><span>Sábados</span><span>{officeHours.saturday}</span></li>
                </ul>
              </dd>
            </div>
          </dl>
          <div className="office-location-actions">
            <Button
              href={officeMap.url}
              isExternal
              icon={<ArrowUpRight size={16} aria-hidden="true" />}
            >
              Abrir en Google Maps
            </Button>
            <Button
              href={visitUrl}
              isExternal
              variant="outline-light"
              icon={<WhatsAppIcon className="size-4" />}
              iconPosition="left"
            >
              Coordinar por WhatsApp
            </Button>
          </div>
        </div>
        <iframe
          className="office-location-map"
          src={officeMap.embedUrl}
          title={`Mapa de la oficina de ${siteConfig.name} en Tingo María`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </section>
  );
}
