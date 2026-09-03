import { MotionConfig } from "framer-motion";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { SectionPreview } from "./components/SectionPreview";
import { TrustStrip } from "./components/TrustStrip";
import { ScrollProgress } from "./components/ui/ScrollProgress";

export default function App() {
  return (
    // reducedMotion="user" honours the OS setting across every animation.
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-bone">
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <TrustStrip />
          <SectionPreview />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
