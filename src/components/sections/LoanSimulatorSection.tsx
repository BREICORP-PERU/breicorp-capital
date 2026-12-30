import LoanSimulator from "@/components/ui/LoanSimulator";

export default function LoanSimulatorSection() {
  return (
    <section id="simulador" className="editorial-section tone-sand simulator-section" aria-labelledby="titulo-simulador">
      <div className="site-shell">
        <div className="simulator-header">
          <p className="simulator-eyebrow">Simulador para prestatarios</p>
          <h2 id="titulo-simulador">Calcula tu propuesta referencial.</h2>
          <p>
            Ajusta el monto y el plazo para ver tu cuota mensual fija y los costos únicos de la operación.
          </p>
        </div>
        <LoanSimulator />
      </div>
    </section>
  );
}
