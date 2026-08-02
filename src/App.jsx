import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { Atmosphere } from "./components/Atmosphere";
import { LoadingScreen, ScrollProgress } from "./components/Chrome";
import { Navbar } from "./components/Navbar";
import { HomePage } from "./pages/HomePage";
import { ProjectsPage } from "./pages/ProjectsPage";

export default function App() {
  return (
    <BrowserRouter>
      <main className="relative min-h-screen overflow-x-clip">
        <LoadingScreen />
        <ScrollProgress />
        <Atmosphere />
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
        </Routes>
        <Toaster />
      </main>
    </BrowserRouter>
  );
}

