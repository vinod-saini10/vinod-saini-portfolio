import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSkillIcon from "./common/AnimatedSkillIcon";

/**
 * SkillCard — Refined for professional Data Science portfolio standard
 * Hover effects: subtle elevation, smooth scale, appearing description, and animated icons
 */
const SkillCard = ({ icon, title, description, percentage }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative bg-white dark:bg-slate-800 rounded-2xl p-8 border border-gray-100 dark:border-slate-700 hover:border-primary/50 dark:hover:border-blue-400/50 transition-all duration-500 shadow-lg hover:shadow-2xl hover:scale-[1.05] hover:-translate-y-2 group cursor-pointer overflow-hidden interactive-card"
    >
      {/* Background Shift Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div className="relative z-10 flex flex-col h-full">
        {/* Icon & Title */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 flex items-center justify-center bg-primary/10 dark:bg-blue-500/10 rounded-xl group-hover:bg-primary/20 transition-all duration-300">
            <AnimatedSkillIcon 
              icon={icon} 
              isHovered={isHovered} 
              className="w-12 h-12"
            />
          </div>
          <h3 className="text-xl font-bold text-gray-800 dark:text-white group-hover:text-primary dark:group-hover:text-blue-400 transition-colors">
            {title}
          </h3>
        </div>

        {/* Description — Animated on hover */}
        <div className="flex-grow">
          <AnimatePresence>
            {isHovered ? (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="text-gray-600 dark:text-slate-400 mb-6 text-sm leading-relaxed"
              >
                {description}
              </motion.p>
            ) : (
              <motion.div
                initial={{ opacity: 1 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-10 invisible"
              />
            )}
          </AnimatePresence>
        </div>

        {/* Progress Section */}
        <div className="mt-auto pt-4">
          <div className="flex justify-between mb-2">
            <span className="text-xs font-medium text-gray-500 dark:text-slate-500 uppercase tracking-wider">Proficiency</span>
            <span className="text-xs font-bold text-primary dark:text-blue-400">{percentage}%</span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-slate-700 rounded-full h-2 overflow-hidden shadow-inner">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${percentage}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="bg-primary dark:bg-blue-500 h-full rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)] relative group-hover:brightness-110 transition-all"
            >
              {/* Shine effect on progress bar hover */}
              <div className="absolute inset-0 bg-white/20 skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Border Highlight (Gradient Outline) */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  );
};

export default SkillCard;
