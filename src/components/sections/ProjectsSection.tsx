"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";
import { projects } from "@/lib/data";
import { fadeUp, staggerContainer, defaultViewport } from "@/lib/animations";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-[clamp(5rem,8vw,8rem)]"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          overline="> PROJECTS"
          title="Featured Work"
          subtitle="Real-world applications built with modern technologies"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <motion.div key={project.name} variants={fadeUp}>
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
