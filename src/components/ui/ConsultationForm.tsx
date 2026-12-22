"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import Link from "next/link";
import Button from "./Button";
import WhatsAppIcon from "./WhatsAppIcon";
import { investorWhatsAppMessage, siteConfig, whatsappHref } from "@/config/siteConfig";
import HoldToReset from "./HoldToReset";

const propertyTypes = ["Casa", "Departamento", "Local comercial", "Terreno", "Otro"];
const subscribe = () => () => {};

export default function ConsultationForm({ purpose }: { purpose: "investment" | "financing" }) {
  const id = useId();
  const financing = purpose === "financing";
  const interactive = useSyncExternalStore(subscribe, () => true, () => false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preparedUrl, setPreparedUrl] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const [preparing, setPreparing] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const fields = [
    { name: "fullName", label: "Nombres y apellidos", autoComplete: "name", maxLength: 120 },
    { name: "phone", label: "Celular / WhatsApp", type: "tel", autoComplete: "tel", maxLength: 16 },
    { name: "email", label: "Correo electrónico", type: "email", autoComplete: "email", maxLength: 254, optional: true },
    { name: "amount", label: financing ? "Monto solicitado (S/)" : "Monto aproximado para invertir (S/)", type: "number" },
    ...(financing ? [{ name: "location", label: "Distrito o ciudad del inmueble", maxLength: 100 }] : []),
  ];

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const get = (name: string) => String(values.get(name) ?? "").trim();
    const fullName = get("fullName");
    const phone = get("phone");
    const email = get("email");
    const amount = Number(get("amount"));
    const location = get("location");
    const property = get("property");
    const nextErrors: Record<string, string> = {};

    if (fullName.length < 3 || fullName.length > 120) nextErrors.fullName = "Ingresa tu nombre completo.";
    if (!/^\+?[0-9 ]{9,16}$/.test(phone) || phone.replace(/\D/g, "").length < 9) nextErrors.phone = "Ingresa un celular válido.";
    if (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) nextErrors.email = "Ingresa un correo válido o deja este campo vacío.";
    if (!Number.isSafeInteger(amount) || amount <= 0) nextErrors.amount = "Ingresa un monto entero mayor a cero.";
    if (financing && (location.length < 2 || location.length > 100)) nextErrors.location = "Indica el distrito o la ciudad del inmueble.";
    if (financing && !propertyTypes.includes(property)) nextErrors.property = "Elige el tipo de inmueble.";
    if (!values.has("consent")) nextErrors.consent = "Acepta el uso de tus datos para continuar.";

    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      (form.elements.namedItem(firstError) as HTMLElement | null)?.focus();
      return;
    }

    const message = financing
      ? [
          "Hola BREICORP CAPITAL, deseo solicitar una evaluación de financiamiento con garantía hipotecaria.",
          `Nombre: ${fullName}`, `Celular: ${phone}`,
          ...(email ? [`Correo: ${email}`] : []),
          `Monto solicitado: S/ ${amount.toLocaleString("es-PE")}`,
          `Ubicación del inmueble: ${location}`, `Tipo de inmueble: ${property}`,
        ].join("\n")
      : investorWhatsAppMessage({ fullName, phone, email, investmentAmount: amount });

    const url = whatsappHref(message);
    setPreparedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
    if (timer.current) clearTimeout(timer.current);
    setPreparing(true);
    timer.current = setTimeout(() => setPreparing(false), 650);
  }

  function describedBy(name: string) {
    return errors[name] ? `${id}-${name}-error` : undefined;
  }

  function fieldError(name: string) {
    return errors[name] && <p className="consultation-error" id={describedBy(name)}>{errors[name]}</p>;
  }

  return (
    <form ref={formRef} className="consultation-form" onSubmit={submit} noValidate onChange={(event) => {
      const field: EventTarget = event.target;
      if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement)) return;
      const { name } = field;
      if (errors[name]) setErrors((current) => ({ ...current, [name]: "" }));
      if (preparedUrl) setPreparedUrl("");
    }}>
      <header><h3>{financing ? "Consulta de financiamiento" : "Consulta de inversión"}</h3><p>Los campos marcados con * son obligatorios.</p></header>
      <div className="consultation-fields">
        {fields.map(({ name, label, type, autoComplete, maxLength, optional }) => (
          <div key={name}>
            <label htmlFor={`${id}-${name}`}>{label} {optional ? "(opcional)" : "*"}</label>
            <input id={`${id}-${name}`} name={name} type={type ?? "text"} autoComplete={autoComplete} maxLength={maxLength}
              min={type === "number" ? 1 : undefined} step={type === "number" ? 1 : undefined} required={!optional}
              aria-invalid={Boolean(errors[name])} aria-describedby={describedBy(name)} />
            {fieldError(name)}
          </div>
        ))}
        {financing && (
          <div>
            <label htmlFor={`${id}-property`}>Tipo de inmueble *</label>
            <select id={`${id}-property`} name="property" required aria-invalid={Boolean(errors.property)} aria-describedby={describedBy("property")}>
              <option value="">Selecciona una opción</option>
              {propertyTypes.map((type) => <option key={type}>{type}</option>)}
            </select>
            {fieldError("property")}
          </div>
        )}
      </div>
      <div>
        <label className="consultation-consent">
          <input name="consent" type="checkbox" required aria-invalid={Boolean(errors.consent)} aria-describedby={describedBy("consent")} />
          <span>Autorizo a {siteConfig.legalEntity} a usar estos datos para preparar mi consulta y responderme si envío el mensaje por WhatsApp. He leído la <Link href="/politica-de-privacidad" target="_blank" rel="noopener noreferrer">política de privacidad</Link>. *</span>
        </label>
        {fieldError("consent")}
      </div>
      <p>Al continuar, WhatsApp puede recibir el texto del enlace antes de que pulses Enviar. Podrás revisar el mensaje antes de enviarlo.</p>
      <Button type="submit" disabled={!interactive} size="lg" fullWidth className={preparing ? "consultation-prepared" : ""} icon={<WhatsAppIcon className="size-5" />} iconPosition="left">{preparing ? "Consulta preparada" : "Abrir consulta en WhatsApp"}</Button>
      <HoldToReset onReset={() => {
        formRef.current?.reset();
        setErrors({});
        setPreparedUrl("");
        setPreparing(false);
        if (timer.current) clearTimeout(timer.current);
      }} />
      <noscript><p><a href={whatsappHref()}>Consultar directamente por WhatsApp</a></p></noscript>
      <div role="status">
        {preparedUrl && <p>La consulta está preparada. Si WhatsApp no se abrió, <a href={preparedUrl} target="_blank" rel="noopener noreferrer">abre tu mensaje aquí</a>.</p>}
      </div>
    </form>
  );
}
