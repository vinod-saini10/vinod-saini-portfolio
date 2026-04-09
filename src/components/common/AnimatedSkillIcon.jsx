import { motion } from "framer-motion";
import * as FaIcons from "react-icons/fa6";
import * as RiIcons from "react-icons/ri";

/**
 * AnimatedSkillIcon — Robust SVG-based animated icons using Framer Motion
 * Replaces Lottie for 100% reliability and performance.
 */
const AnimatedSkillIcon = ({ icon, isHovered, className = "" }) => {
  // Determine which icon set to use (Fa or Ri)
  const IconComponent = FaIcons[icon] || RiIcons[icon];

  if (!IconComponent) {
    // Fallback to a generic icon if name doesn't match
    return <RiIcons.RiLightbulbLine className={`${className} text-primary`} />;
  }

  // Animation variants based on icon type/name
  const getAnimation = () => {
    if (icon.toLowerCase().includes("python") || icon.toLowerCase().includes("cog")) {
      return {
        animate: { rotate: isHovered ? 360 : 0 },
        transition: { duration: 2, ease: "linear", repeat: isHovered ? Infinity : 0 }
      };
    }
    if (icon.toLowerCase().includes("database") || icon.toLowerCase().includes("server")) {
      return {
        animate: { y: isHovered ? [0, -5, 0] : 0 },
        transition: { duration: 1.5, repeat: isHovered ? Infinity : 0 }
      };
    }
    if (icon.toLowerCase().includes("chart") || icon.toLowerCase().includes("graph")) {
      return {
        animate: { scale: isHovered ? [1, 1.2, 1] : 1 },
        transition: { duration: 1, repeat: isHovered ? Infinity : 0 }
      };
    }
    return {
      animate: { scale: isHovered ? 1.2 : 1 },
      transition: { type: "spring", stiffness: 300, damping: 10 }
    };
  };

  const anim = getAnimation();

  return (
    <motion.div
      animate={anim.animate}
      transition={anim.transition}
      className={`flex items-center justify-center ${className} text-primary dark:text-blue-400`}
    >
      <IconComponent size="100%" />
    </motion.div>
  );
};

export default AnimatedSkillIcon;
