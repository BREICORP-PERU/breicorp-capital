import type { ReactNode } from "react";
import Link from "next/link";
import Button from "./Button";
import EditorialImage from "./EditorialImage";
import type { Photo } from "@/data/photos";

export function ServiceHero({
  title, description, photo, contact, formHref,
}: {
  title: string;
  description: string;
  photo: Photo;
  contact: string;
  formHref?: string;
}) {
  return (
    <>
      <nav className="breadcrumb" aria-label="Ruta de navegación">
        <div className="site-shell"><Link href="/">Inicio</Link><span aria-hidden="true"> / </span>{title}</div>
      </nav>
      <header className="commercial-hero">
        <div className="site-shell inner-hero editorial-split">
          <div className="section-intro section-intro-inline">
            <h1 className="page-headline">{title}</h1>
            <p>{description}</p>
            <div className="action-row">
              {formHref && <Button href={formHref} size="lg">Solicita tu evaluación</Button>}
              <Button href={contact} isExternal size="lg" variant={formHref ? "outline-light" : "primary"}>Consultar por WhatsApp</Button>
            </div>
          </div>
          <EditorialImage photo={photo} sizes="(min-width: 1440px) 710px, (min-width: 768px) 54vw, 94vw" preload />
        </div>
      </header>
    </>
  );
}

export function ServiceDetail({
  id,
  title,
  photo,
  children,
}: {
  id: string;
  title: string;
  photo: Photo;
  children: ReactNode;
}) {
  return (
    <section className="editorial-split service-chapter" aria-labelledby={id}>
      <div className="space-y-4">
        <h2 id={id}>{title}</h2>
        {children}
      </div>
      <EditorialImage photo={photo} />
    </section>
  );
}
