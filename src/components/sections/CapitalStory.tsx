import EditorialImage from "@/components/ui/EditorialImage";
import { photos } from "@/data/photos";
import CapitalMotion from "@/components/ui/CapitalMotion";
import Flashlight from "@/components/ui/Flashlight";
import MotionSettings from "@/components/ui/MotionSettings";

const scenes = [
  { title: "Patrimonio", description: "Todo comienza con el valor de tu propiedad.", photo: photos.property },
  { title: "Garantía", description: "Tu patrimonio se convierte en respaldo financiero.", photo: photos.documents },
  { title: "Crecimiento", description: "Nuevas oportunidades para impulsar tus proyectos.", photo: photos.business },
];

export default function CapitalStory() {
  return (
    <section className="capital-story" aria-labelledby="potencial-patrimonial">
      <div className="site-shell capital-story-grid">
        <div className="capital-story-intro" data-photo-trail>
          <h2 id="potencial-patrimonial">Tu propiedad tiene más potencial del que imaginas.</h2>
          <div className="story-motion-controls"><Flashlight /><MotionSettings /></div>
          <CapitalMotion />
        </div>
        <ol className="capital-scenes">
          {scenes.map((scene, index) => (
            <li key={scene.title} className="capital-scene">
              <div className="capital-scene-window">
                <div className="capital-scene-parallax">
                  <div className="capital-scene-depth">
                    <EditorialImage photo={scene.photo} sizes="(min-width: 1440px) 800px, (min-width: 1024px) 56vw, 92vw" quality={65} />
                  </div>
                </div>
              </div>
              <div className="capital-scene-caption">
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{scene.title}</h3><p>{scene.description}</p></div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
