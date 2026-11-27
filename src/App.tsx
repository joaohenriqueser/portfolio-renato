import React, { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InteractiveModal } from './components/InteractiveModal';
import { Navbar } from './components/Navbar';
import { ProjectGrid } from './components/ProjectGrid';
import { ShowcaseSection } from './components/ShowcaseSection';
import { VideoModal } from './components/VideoModal';
import {
  audioProjects,
  interactiveProjects,
  videoProjects,
} from './data/projectsData';
import { InteractiveProject, VideoProject } from './types/media';

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [modalVideo, setModalVideo] = useState<VideoProject | null>(null);
  const [modalInteractive, setModalInteractive] =
    useState<InteractiveProject | null>(null);

  useEffect(() => {
    const sectionIds = ['inicio', 'sobre', 'projetos', 'showcase'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-zinc-900">
      <Navbar activeSection={activeSection} />

      <main>
        <HeroSection
          featuredVideo={videoProjects[0]}
          onOpenFeaturedVideo={(project) => setModalVideo(project)}
        />

        <AboutSection />

        <ProjectGrid
          videos={videoProjects}
          audios={audioProjects}
          interactives={interactiveProjects}
          onSelectVideo={(project) => setModalVideo(project)}
          onSelectInteractive={(project) => setModalInteractive(project)}
        />

        <ShowcaseSection
          videos={videoProjects}
          onExpandModal={(project) => setModalVideo(project)}
        />
      </main>

      <Footer />

      <VideoModal
        project={modalVideo}
        onClose={() => setModalVideo(null)}
      />

      <InteractiveModal
        project={modalInteractive}
        onClose={() => setModalInteractive(null)}
      />
    </div>
  );
};

export default App;
