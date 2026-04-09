import { aiTools } from "../utils/constants";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

/**
 * AITools — Grid of AI tools/frameworks used
 */
const AITools = () => {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section className="py-20 bg-white dark:bg-slate-900 transition-colors duration-500">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold gradient-text mb-4 text-3d dark:text-shadow-none">
            AI Tools I Use
          </h2>
          <p className="text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">
            Exploring the latest AI technologies to enhance my data science
            projects
          </p>
        </div>

        {/* Tools Grid */}
        <div
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-700 ${
            isVisible ? "section-visible" : "section-hidden"
          }`}
        >
          {aiTools.map((tool) => (
            <div
              key={tool.id}
              className="bg-white dark:bg-slate-800/50 rounded-2xl shadow-lg p-6 border border-pink-100 dark:border-slate-700 hover:border-primary dark:hover:border-blue-400 transition-all hover:shadow-xl hover-lift group"
            >
              <div className="w-14 h-14 flex items-center justify-center bg-primary/10 dark:bg-blue-500/10 rounded-xl mb-4 group-hover:bg-primary group-hover:text-white dark:group-hover:bg-blue-500 transition-all">
                <i className={`${tool.icon} text-primary dark:text-blue-400 ri-2x group-hover:text-inherit`}></i>
              </div>
              <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">{tool.title}</h3>
              <p className="text-gray-600 dark:text-slate-400 text-sm leading-relaxed">{tool.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AITools;
