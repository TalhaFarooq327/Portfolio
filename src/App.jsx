import { Toaster } from "sonner";
import { Atmosphere } from "./components/Atmosphere";
import { LoadingScreen, ScrollProgress } from "./components/Chrome";
import { Navbar } from "./components/Navbar";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { TechStack } from "./sections/TechStack";
import { Projects } from "./sections/Projects";
import { Timeline } from "./sections/Timeline";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";

export default function App() {
  return (
    <main className="relative min-h-screen overflow-x-clip">
      <LoadingScreen />
      <ScrollProgress />
      <Atmosphere />
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <Projects />
      <Timeline />
      <Contact />
      <Footer />
      <Toaster />
    </main>
  );
}
