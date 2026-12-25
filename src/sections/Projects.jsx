import { useState } from "react";
import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import { projects } from "../utils/constants";

const filters = ["All", "Data Analysis", "Data Science", "ML Engineering", "AI / ML"];
const featuredIds = ["edurisk", "stock-analysis", "house-price"];

const Projects = ({ featuredOnly = false }) => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState("All");
  const visible = featuredOnly
    ? featuredIds.map((id) => projects.find((p) => p.id === id)).filter(Boolean)
    : filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-16 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-blue-600 font-bold tracking-widest text-sm">FEATURED PROJECTS</p>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 dark:text-white">Things I&apos;ve Built</h2>
          </div>
          {featuredOnly && <Link to="/projects" className="text-blue-600 font-semibold">View all projects →</Link>}
        </div>

        {!featuredOnly && (
          <div className="flex flex-wrap gap-2 mb-8">
            {filters.map((item) => (
              <button key={item} onClick={() => setFilter(item)} className={`px-4 py-2 rounded-full text-sm font-semibold ${filter === item ? "bg-blue-600 text-white" : "bg-white dark:bg-slate-800 dark:text-white border border-slate-200 dark:border-slate-700"}`}>
                {item}
              </button>
            ))}
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((project) => (
            <div key={project.id}>
              <p className="text-blue-600 text-sm font-bold mb-2">{project.category}</p>
              <ProjectCard {...project} onViewDetails={() => setSelectedProject(project)} />
            </div>
          ))}
        </div>
      </div>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};

export default Projects;
