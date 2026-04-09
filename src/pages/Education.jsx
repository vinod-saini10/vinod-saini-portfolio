import { education } from "../utils/constants";
import { motion } from "framer-motion";

const Education = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-white to-blue-50 dark:from-slate-900 dark:to-slate-800 transition-colors duration-500">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold gradient-text mb-12 text-center">Education</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl border border-blue-100 dark:border-slate-700 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 dark:bg-blue-500/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
              
              <div className="flex items-start gap-4 relative z-10">
                <div className="w-12 h-12 flex items-center justify-center bg-primary/10 dark:bg-blue-500/10 rounded-xl text-primary dark:text-blue-400">
                  <i className="ri-graduation-cap-line ri-2x"></i>
                </div>
                <div>
                  <span className="text-sm font-bold text-primary dark:text-blue-400 mb-1 block">{edu.duration}</span>
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-1 group-hover:text-primary dark:group-hover:text-blue-400 transition-colors">{edu.degree}</h3>
                  <h4 className="text-lg font-medium text-gray-600 dark:text-slate-400 mb-2">{edu.specialization || ""}</h4>
                  <p className="font-semibold text-gray-800 dark:text-slate-200 mb-3">{edu.institution}</p>
                  <p className="text-gray-600 dark:text-slate-400 text-sm leading-relaxed">{edu.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
