import { certificates } from "../utils/constants";
import { motion } from "framer-motion";

const Certificates = () => {
  return (
    <section className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold gradient-text mb-12 text-center">Certifications</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-slate-700 hover:shadow-2xl transition-all group"
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <i className="ri-medal-line text-white text-4xl"></i>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{cert.title}</h3>
                {cert.url && <a href={cert.url} target="_blank" rel="noreferrer" className="text-blue-600 font-semibold text-sm">View Certificate →</a>}
                <div className="flex justify-between items-center mt-3">
                  <span className="text-gray-600 dark:text-slate-400 font-medium">{cert.issuer}</span>
                  {cert.date && <span className="text-sm bg-blue-100 dark:bg-blue-900/40 text-primary dark:text-blue-400 px-3 py-1 rounded-full">{cert.date}</span>}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
