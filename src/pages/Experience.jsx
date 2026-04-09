import { experience } from "../utils/constants";
import { motion } from "framer-motion";

const Experience = () => {
  return (
    <section className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold gradient-text mb-12 text-center">My Experience</h2>
        
        <div className="max-w-4xl mx-auto">
          {experience.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              className="relative pl-8 border-l-2 border-primary dark:border-blue-500 pb-12 last:pb-0"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary dark:bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
              
              <div className="bg-gray-50 dark:bg-slate-800 p-8 rounded-2xl shadow-xl hover:translate-x-2 transition-transform duration-300">
                <span className="text-sm font-bold text-primary dark:text-blue-400 mb-2 block">{exp.duration}</span>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-1">{exp.role}</h3>
                <h4 className="text-lg font-medium text-gray-600 dark:text-slate-400 mb-4">{exp.company}</h4>
                <p className="text-gray-700 dark:text-slate-300 mb-4">{exp.description}</p>
                <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-slate-400">
                  {exp.tasks.map((task, i) => (
                    <li key={i}>{task}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
