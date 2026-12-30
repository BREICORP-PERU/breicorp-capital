import LoanSimulator from "@/components/ui/LoanSimulator";

export default function LoanSimulatorSection() {
  return (
    <section id="simulador" className="editorial-section tone-sand simulator-section" aria-labelledby="titulo-simulador">
      <div className="site-shell">
        <div className="section-intro">
          <p className="simulator-eyebrow">Simulador para prestatarios</p>
          <h2 id="titulo-simulador">Calcula tu propuesta referencial.</h2>
          <p>
            Elige el monto y el plazo de tu financiamiento con garantía hipotecaria para conocer al instante la cuota
            mensual de interés, el total de intereses del plazo y los costos únicos de la operación.
          </p>
        </div>
        <LoanSimulator />
      </div>
    </section>
  );
}
