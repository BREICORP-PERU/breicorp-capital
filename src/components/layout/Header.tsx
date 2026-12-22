"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import BrandLogo from "@/components/ui/BrandLogo";
import Button from "@/components/ui/Button";
import { siteConfig, whatsappHref } from "@/config/siteConfig";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const [hash, setHash] = useState("");
  const [atHero, setAtHero] = useState(false);
  const creditWhatsAppUrl = whatsappHref(siteConfig.contact.whatsappDefaultMessage);

  useEffect(() => {
    function sync() {
      setHash(window.location.hash);
      setAtHero(pathname === "/" && window.scrollY < 24);
    }
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("scroll", sync, { passive: true });
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("scroll", sync);
    };
  }, [pathname]);

  function current(href: string) {
    if (href === pathname || (href === "/guias" && pathname.startsWith("/guias/"))) return "page";
    if (pathname === "/" && href === `/${hash || "#inicio"}`) return "location";
    return undefined;
  }

  return (
    <header
      className="site-header"
      data-home={pathname === "/"}
      data-hero-top={pathname === "/" && atHero && !mobileMenuOpen}
      onKeyDown={(event) => {
        if (event.key === "Escape" && mobileMenuOpen) {
          setMobileMenuOpen(false);
          toggleRef.current?.focus();
        }
      }}
    >
      <div className="site-shell header-row">
        <BrandLogo size="md" />
        <nav aria-label="Navegación principal" className="header-desktop-nav">
          {siteConfig.navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              transitionTypes={item.href.includes("#") ? undefined : ["glass"]}
              aria-current={current(item.href)}
              onClick={() => setHash(new URL(item.href, window.location.href).hash)}
            >
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Button href={creditWhatsAppUrl} isExternal size="sm" icon={<ArrowUpRight className="size-4" />}>
            Evaluación
          </Button>
          <button
            ref={toggleRef}
            type="button"
            className="header-toggle"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú de navegación"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-menu"
        aria-label="Menú móvil"
        className="header-mobile-nav"
        data-open={mobileMenuOpen}
        inert={!mobileMenuOpen}
      >
        <div className="site-shell">
          {siteConfig.navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              transitionTypes={item.href.includes("#") ? undefined : ["glass"]}
              onClick={() => {
                setHash(new URL(item.href, window.location.href).hash);
                setMobileMenuOpen(false);
              }}
              aria-current={current(item.href)}
            >
              {item.name}
            </Link>
          ))}
          <a href={creditWhatsAppUrl} target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)}>
            WhatsApp {siteConfig.contact.whatsappDisplay}
          </a>
        </div>
      </nav>
    </header>
  );
}
