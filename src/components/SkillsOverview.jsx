import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import AnimatedSkillIcon from "./common/AnimatedSkillIcon";

const skillsData = [
  { name: "Python", level: "Expert", percentage: 90, icon: "FaPython" },
  { name: "Data Analysis", level: "Expert", percentage: 85, icon: "RiBarChartGroupedFill" },
  { name: "Machine Learning", level: "Advanced", percentage: 80, icon: "RiRobot2Line" },
  { name: "Data Visualization", level: "Advanced", percentage: 75, icon: "RiPieChart2Line" },
  { name: "NLP", level: "Intermediate", percentage: 65, icon: "RiMessage3Line" },
  { name: "Database", level: "Advanced", percentage: 80, icon: "FaDatabase" },
];

/**
 * SkillsOverview — Modern horizontal bar representation of skills
 */
const SkillsOverview = () => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.2 });

  return (
    <div
      ref={ref}
      className="mt-20 bg-white dark:bg-slate-800/50 rounded-3xl shadow-2xl p-8 lg:p-12 border border-blue-50 dark:border-slate-700 transition-all duration-500"
    >
      <div className="text-center mb-12">
        <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent mb-4">
          Expertise Overview
        </h3>
        <p className="text-gray-500 dark:text-gray-400">
          Scaling the peaks of data science through continuous learning
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
        {skillsData.map((skill, index) => (
          <div 
            key={skill.name} 
            className="group p-4 rounded-xl hover:bg-white dark:hover:bg-slate-700/50 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 cursor-pointer border border-transparent hover:border-primary/20 interactive-card"
          >
            <div className="flex justify-between items-end mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center bg-blue-50 dark:bg-slate-700 rounded-lg group-hover:bg-primary group-hover:text-white group-hover:rotate-12 transition-all duration-300">
                  <AnimatedSkillIcon 
                    icon={skill.icon} 
                    isHovered={false} // The card hover already handles rotation/scaling via Tailwind classes in this layout
                    className="w-6 h-6" 
                  />
                </div>
                <span className="font-bold text-gray-700 dark:text-gray-200 group-hover:text-primary dark:group-hover:text-blue-400 transition-colors">
                  {skill.name}
                </span>
              </div>
              <span className="text-sm font-semibold text-primary dark:text-blue-400">
                {skill.level}
              </span>
            </div>

            <div className="h-4 w-full bg-gray-100 dark:bg-slate-700 rounded-full overflow-hidden relative shadow-inner">
              <div
                className="h-full bg-gradient-to-r from-primary to-blue-400 dark:from-blue-600 dark:to-blue-400 transition-all duration-1000 ease-out relative group-hover:brightness-110"
                style={{
                  width: isVisible ? `${skill.percentage}%` : "0%",
                  transitionDelay: `${index * 100}ms`,
                }}
              >
                {/* Modern Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 pt-8 border-t border-gray-100 dark:border-slate-700 flex flex-wrap justify-center gap-8 text-sm font-medium">
        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
          <div className="w-3 h-3 rounded-full bg-primary"></div>
          <span>Practical Experience</span>
        </div>
        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
          <div className="w-3 h-3 rounded-full bg-blue-300"></div>
          <span>Theoretical Knowledge</span>
        </div>
      </div>
    </div>
  );
};

export default SkillsOverview;
