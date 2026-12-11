import Hero from "./Hero.jsx";
import Marquee from "./Marquee.jsx";
import Manifesto from "./Manifesto.jsx";
import Collection from "./Collection.jsx";
import EditorialCut from "./EditorialCut.jsx";
import Story from "./Story.jsx";
import Feature from "./Feature.jsx";
import Newsletter from "./Newsletter.jsx";

export default function Home({ loaded, motionPaused, onToggleMotionPaused, savedIds, onToggleSave, onOpenProduct }) {
  return (
    <>
      <Hero ready={loaded} />
      <Marquee paused={motionPaused} onTogglePaused={onToggleMotionPaused} />
      <Manifesto />
      <Collection savedIds={savedIds} onToggleSave={onToggleSave} onOpenProduct={onOpenProduct} />
      <EditorialCut />
      <Story />
      <Feature />
      <Newsletter />
    </>
  );
}
