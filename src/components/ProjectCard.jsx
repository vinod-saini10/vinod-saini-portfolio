/**
 * ProjectCard — Reusable project card
 * Props: title, description, image, icon, tags, metrics, githubUrl, liveUrl, onViewDetails
 */
const ProjectCard = ({
  title,
  description,
  image,
  icon,
  tags,
  metrics,
  githubUrl,
  liveUrl,
  onViewDetails,
}) => {
  return (
    <div className="project-card parallax-tilt bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden glow-effect hover:shadow-2xl transition-all duration-300 border border-transparent dark:border-slate-700">
      {/* Project Image */}
      <div className="h-48 overflow-hidden relative group">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700 dark:opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
      </div>

      {/* Card Content */}
      <div className="p-6">
        {/* Title Row */}
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white leading-tight">{title}</h3>
          <div className="w-8 h-8 flex items-center justify-center bg-primary/10 dark:bg-blue-500/20 rounded-full flex-shrink-0 ml-2">
            <i className={`${icon} text-primary dark:text-blue-400`}></i>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 dark:text-slate-300 mb-4 text-sm leading-relaxed line-clamp-2">
          {description}
        </p>

        {/* Metrics (if available) */}
        {metrics && (
          <div className="flex gap-2 mb-4">
            {Object.entries(metrics).map(([key, value]) => (
              <div key={key} className="bg-blue-50 dark:bg-slate-700/50 border border-blue-100 dark:border-slate-600 rounded-lg px-3 py-1 flex-1">
                <span className="text-[10px] text-gray-500 dark:text-slate-400 block uppercase tracking-wider">{key}</span>
                <span className="text-sm font-bold text-primary dark:text-blue-400">{value}</span>
              </div>
            ))}
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 bg-primary/5 dark:bg-blue-500/10 text-primary dark:text-blue-400 text-[11px] rounded-full font-semibold border border-primary/10 dark:border-blue-400/20"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onViewDetails}
            className="flex-1 bg-primary text-white px-4 py-2 rounded-button font-medium shadow-lg hover:shadow-xl transition-all button-3d text-sm"
          >
            Details
          </button>
          {githubUrl && githubUrl !== "#" && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 flex items-center justify-center bg-gray-900 dark:bg-slate-700 text-white rounded-button hover:bg-gray-700 dark:hover:bg-slate-600 transition-colors flex-shrink-0"
              title="View on GitHub"
            >
              <i className="ri-github-fill"></i>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
