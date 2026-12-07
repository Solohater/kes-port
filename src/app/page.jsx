'use client';

import { useState, useCallback } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import WorksGallery from '@/components/WorksGallery';
import DesignPrinciples from '@/components/DesignPrinciples';
import PracticeCV from '@/components/PracticeCV';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ProjectModal from '@/components/ProjectModal';
import CommandPalette from '@/components/CommandPalette';
import { projects } from '@/data/portfolioData';

export default function Home() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const handleSearchClose = useCallback((action) => {
    if (action === 'toggle') {
      setSearchOpen((prev) => !prev);
    } else {
      setSearchOpen(false);
    }
  }, []);

  return (
    <main className="min-h-screen relative flex flex-col">
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      <Hero onSelectFeatured={() => setSelectedProject(projects[0])} />
      <WorksGallery onSelectProject={setSelectedProject} />
      <DesignPrinciples />
      <PracticeCV />
      <Contact />
      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />

      <CommandPalette
        open={searchOpen}
        onClose={handleSearchClose}
        onSelectProject={setSelectedProject}
      />
    </main>
  );
}
