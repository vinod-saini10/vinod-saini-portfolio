import { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import { projects } from "../utils/constants";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

/**
 * Projects — 5-card grid (3 existing + 2 new: EduRisk + Stock Analysis)
 */
const Projects = ({ featuredOnly = false }) => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [ref, isVisible] = useIntersectionObserver();

  const displayProjects = featuredOnly ? projects.slice(0, 2) : projects;

  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-pink-50 to-white dark:from-slate-800 dark:to-slate-900 transition-colors duration-500">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold gradient-text mb-4 text-3d dark:text-shadow-none">
            My Projects
          </h2>
          <p className="text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">
            Showcasing my journey through data science and AI
          </p>
        </div>

        {/* Projects Grid */}
        <div
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-700 ${
            isVisible ? "section-visible" : "section-hidden"
          }`}
        >
          {displayProjects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              image={project.image}
              icon={project.icon}
              tags={project.tags}
              metrics={project.metrics}
              githubUrl={project.githubUrl}
              liveUrl={project.liveUrl}
              onViewDetails={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Projects;
