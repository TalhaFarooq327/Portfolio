import { useEffect } from "react";
import { Projects } from "../sections/Projects";
import { Footer } from "../sections/Footer";

export function ProjectsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20 pb-1 min-h-screen">
      <Projects featuredOnly={false} />
      <Footer />
    </div>
  );
}
