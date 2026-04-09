import SkillCard from "../components/SkillCard";
import SkillsOverview from "../components/SkillsOverview";
import { skills } from "../utils/constants";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

/**
 * Skills — Grid of skill cards + modern expertise bars
 */
const Skills = () => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section id="skills" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold gradient-text mb-4 text-3d dark:text-3d-dark">
            My Skills
          </h2>
          <p className="text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">
            Exploring the universe of data through various technologies
          </p>
        </div>

        {/* Skill Cards Grid */}
        <div
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-700 ${
            isVisible ? "section-visible" : "section-hidden"
          }`}
        >
          {skills.map((skill) => (
            <SkillCard
              key={skill.id}
              icon={skill.icon}
              title={skill.title}
              description={skill.description}
              percentage={skill.percentage}
            />
          ))}
        </div>

        {/* Modern Skills Overview (Replacement for Radar Chart) */}
        <SkillsOverview />
      </div>
    </section>
  );
};

export default Skills;
