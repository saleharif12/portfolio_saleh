"use client";

import { useState, type FC } from "react";
import { ProjectDetails } from "@/components/portfolio/project-details";
import { InteractiveShowcase } from "@/components/projects/interactive-showcase";
import { ProjectsHeader } from "@/components/projects/projects-header";
import { MY_PROJECTS } from "@/constants/portfolio-constants";
import { type Project } from "@/types/portfolio-types";

export const Projects: FC = () => {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="work" className="relative pb-16 sm:pb-24 md:pb-28">
      <ProjectsHeader total={MY_PROJECTS.length} />
      <InteractiveShowcase onOpen={setActive} />

      {active && (
        <ProjectDetails {...active} closeModal={() => setActive(null)} />
      )}
    </section>
  );
};
