import { useState } from "react";
import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import { projects } from "../utils/constants";

const filters = ["All", "Data Analysis", "Data Science", "ML Engineering", "AI / ML"];
const featuredIds = ["edurisk", "imdb-bert", "cifar10"];
const projectOrder = ["edurisk", "imdb-bert", "cifar10", "vizwiz-captioning", "facemask-ai-studio", "house-price", "forest-fire", "kidney-tumor"];

const Projects = ({ featuredOnly = false }) => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState("All");
  const visible = featuredOnly
    ? featuredIds.map((id) => projects.find((p) => p.id === id)).filter(Boolean)
    : [...projects].sort((a, b) => projectOrder.indexOf(a.id) - projectOrder.indexOf(b.id)).filter((p) => filter === "All" || p.category === filter);

  return (
    <section id="projects" className={`py-14 ${featuredOnly ? "bg-white" : "bg-slate-50 dark:bg-slate-900"}`}>
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div>
            <p className="text-blue-600 font-bold tracking-widest text-xs">FEATURED PROJECTS</p>
            <h2 className="text-3xl font-bold mt-1 dark:text-white">Things I&apos;ve Built</h2>
          </div>
          {featuredOnly && <Link to="/projects" className="text-blue-600 font-semibold border border-slate-200 rounded-md px-4 py-2">View All Projects →</Link>}
        </div>

        {!featuredOnly && (
          <div className="flex flex-wrap gap-2 mb-8">
            {filters.map((item) => (
              <button key={item} onClick={() => setFilter(item)} className={`px-4 py-2 rounded-full text-sm font-semibold ${filter === item ? "bg-blue-600 text-white" : "bg-white dark:bg-slate-800 dark:text-white border border-slate-200 dark:border-slate-700"}`}>{item}</button>
            ))}
          </div>
        )}

        {featuredOnly ? (
          <div className="grid lg:grid-cols-3 gap-5">
            {visible.map((project) => (
              <article key={project.id} className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden grid grid-cols-[42%_58%] min-h-[260px]">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                <div className="p-4 flex flex-col">
                  <h3 className="font-bold leading-snug">{project.title}</h3>
                  <p className="text-blue-600 text-xs font-bold mt-1">{project.category}</p>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed line-clamp-4">{project.description}</p>
                  <div className="flex flex-wrap gap-1 mt-3">
                    {project.tags.map((tag) => <span key={tag} className="text-[10px] bg-slate-100 rounded px-1.5 py-0.5">{tag}</span>)}
                  </div>
                  <button onClick={() => setSelectedProject(project)} className="text-blue-600 text-sm font-semibold text-left mt-auto pt-3">View Project →</button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((project) => (
              <div key={project.id}>
                <p className="text-blue-600 text-sm font-bold mb-2">{project.category}</p>
                <ProjectCard {...project} onViewDetails={() => setSelectedProject(project)} />
              </div>
            ))}
          </div>
        )}
      </div>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};

export default Projects;
