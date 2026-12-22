"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

export default function HoldToReset({ onReset }: { onReset: () => void }) {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [holding, setHolding] = useState(false);
  const [confirmation, setConfirmation] = useState(false);
  const [completed, setCompleted] = useState(false);
  function cancel() {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    setHolding(false);
  }
  function reset() {
    cancel();
    onReset();
    setConfirmation(false);
    setCompleted(true);
  }
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  return <div className="reset-consultation">
    <button type="button" className="hold-reset" data-holding={holding}
      aria-label="Mantén pulsado para restablecer el formulario" onPointerDown={(event) => {
        if (event.button !== 0) return;
        cancel();
        setCompleted(false);
        event.currentTarget.setPointerCapture(event.pointerId);
        setHolding(true);
        timer.current = setTimeout(reset, 1000);
      }} onPointerUp={cancel} onPointerCancel={cancel} onLostPointerCapture={cancel} onBlur={cancel}
      onClick={(event) => {
        if (event.detail === 0) { setCompleted(false); setConfirmation(true); }
      }}>
      <span className="hold-fill" aria-hidden="true" /><RotateCcw size={16} aria-hidden="true" /> <span>Mantén para limpiar</span>
    </button>
    {confirmation && <div className="reset-confirmation" role="group" aria-label="Confirmar restablecimiento">
      <span>¿Limpiar los datos del formulario?</span>
      <button type="button" onClick={reset}>Confirmar</button>
      <button type="button" onClick={() => setConfirmation(false)}>Cancelar</button>
    </div>}
    {completed && <p role="status">Formulario restablecido.</p>}
  </div>;
}
