import { Hero } from "../sections/Hero";
import { About } from "../sections/About";
import { TechStack } from "../sections/TechStack";
import { Projects } from "../sections/Projects";
import { Timeline } from "../sections/Timeline";
import { Contact } from "../sections/Contact";
import { Footer } from "../sections/Footer";

export function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <TechStack />
      <Projects featuredOnly={true} />
      <Timeline />
      <Contact />
      <Footer />
    </>
  );
}
