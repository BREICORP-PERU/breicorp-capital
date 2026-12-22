import { ArrowDownRight, ChevronDown } from "lucide-react";
import EditorialImage from "./EditorialImage";
import type { Photo } from "@/data/photos";

type Stage = {
  id: string;
  label: string;
  title: string;
  description: string;
  photo: Photo;
  detail?: string;
};

export default function IllustratedProcess({ label, stages }: {
  label: string;
  stages: readonly Stage[];
}) {
  return (
    <div className="illustrated-process">
      <nav aria-label={label} className="process-nav" data-process-nav>
        <div className="pour-progress" aria-hidden="true">
          <div className="pour-vessel"><div className="pour-water"><span /></div></div>
          <span>Avance del recorrido</span>
        </div>
        <ol>
          {stages.map((stage, index) => (
            <li key={stage.id}>
              <a href={`#${stage.id}`} aria-current={index === 0 ? "step" : undefined}>
                <span className="process-number" aria-hidden="true">{index + 1}</span>
                {stage.label}
                <ArrowDownRight size={17} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <ol className="process-stages" aria-label={label}>
        {stages.map((stage, index) => (
          <li key={stage.id} id={stage.id} className="process-stage" data-process-stage>
            <details open>
              <summary>
                <span className="process-number" aria-hidden="true">{index + 1}</span>
                <span className="process-stage-label">{stage.label}</span>
                <ChevronDown size={19} aria-hidden="true" />
              </summary>
              <div className="process-stage-body" data-editorial-reveal>
                <EditorialImage photo={stage.photo} decorative className="process-photo" sizes="(min-width: 1440px) 868px, (min-width: 900px) 62vw, 92vw" quality={65} />
                <div className="process-stage-copy">
                  <h3 className="process-stage-title">{stage.title}</h3>
                  <p>{stage.description}</p>
                  {stage.detail && <p className="process-stage-detail">{stage.detail}</p>}
                </div>
              </div>
            </details>
          </li>
        ))}
      </ol>
    </div>
  );
}
