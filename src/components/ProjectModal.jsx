import { useEffect } from "react";

/**
 * ProjectModal — Animated portal-style modal for project details
 * Props: project (object | null), onClose (fn)
 */
const ProjectModal = ({ project, onClose }) => {
  // Close on ESC key
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.addEventListener("keydown", handleKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4 transition-all duration-300"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto animate-[fadeInUp_0.3s_ease] border border-transparent dark:border-slate-800">
        <div className="p-6 md:p-10">
          {/* Header */}
          <div className="flex justify-between items-start mb-6">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">{project.title}</h3>
            <button
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-600 dark:text-slate-400 rounded-full transition-all flex-shrink-0 ml-4 hover:rotate-90"
              aria-label="Close modal"
            >
              <i className="ri-close-line ri-lg"></i>
            </button>
          </div>

          {/* Project Image */}
          <div className="relative group rounded-2xl overflow-hidden mb-8 shadow-lg">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-64 md:h-80 object-cover object-top dark:opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
              {/* Overview */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-3">
                  <span className="w-1.5 h-6 bg-primary rounded-full"></span>
                  Project Overview
                </h4>
                <p className="text-gray-600 dark:text-slate-300 leading-relaxed text-base">
                  {project.modalContent.overview}
                </p>
              </div>

              {/* Key Features */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-3">
                  <span className="w-1.5 h-6 bg-primary rounded-full"></span>
                  Key Features
                </h4>
                <ul className="space-y-2">
                  {project.modalContent.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-600 dark:text-slate-300">
                      <i className="ri-checkbox-circle-line text-primary mt-1"></i>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-8">
              {/* Technologies */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-primary/5 dark:bg-blue-500/10 text-primary dark:text-blue-400 text-xs rounded-lg font-semibold border border-primary/10 dark:border-blue-400/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Impact Card */}
              <div className="bg-blue-50 dark:bg-slate-800 p-5 rounded-2xl border border-blue-100 dark:border-slate-700 shadow-sm transition-colors">
                <h4 className="text-sm font-bold text-primary dark:text-blue-400 uppercase tracking-wider mb-2">Impact & Result</h4>
                <p className="text-sm text-gray-600 dark:text-slate-300 leading-relaxed italic">
                  "{project.modalContent.results}"
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-10 pt-6 border-t border-gray-100 dark:border-slate-800">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gray-900 dark:bg-slate-700 text-white rounded-xl hover:bg-black dark:hover:bg-slate-600 transition-all font-bold group"
            >
              <i className="ri-github-fill ri-lg group-hover:scale-110 transition-transform"></i>
              Explore Repository
            </a>
            <a
              href={project.liveUrl}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-xl hover:bg-blue-700 transition-all font-bold group shadow-lg shadow-primary/20"
            >
              <i className="ri-external-link-line ri-lg group-hover:scale-110 transition-transform"></i>
              Launch Live Demo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
