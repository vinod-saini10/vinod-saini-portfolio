import { socialLinks } from "../../utils/constants";
import * as FaIcons from "react-icons/fa6";
import { motion } from "framer-motion";

const SocialIcons = ({ className = "" }) => {
  return (
    <div className={`flex gap-4 ${className}`}>
      {socialLinks.map((link) => {
        const Icon = FaIcons[link.icon];
        return (
          <motion.a
            key={link.id}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            aria-label={link.label}
            whileHover={{ scale: 1.15, y: -5 }}
            whileTap={{ scale: 0.95 }}
            className={`w-12 h-12 flex items-center justify-center bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-100 dark:border-slate-700 transition-all duration-300 group hover:shadow-2xl ${link.glow}`}
          >
            {Icon && (
              <Icon 
                className={`text-2xl transition-colors duration-300 ${link.color}`} 
              />
            )}
          </motion.a>
        );
      })}
    </div>
  );
};

export default SocialIcons;
