import ProjectsSection from "../sections/Projects";
import { motion } from "framer-motion";

const ProjectsPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="pt-10">
        <ProjectsSection />
      </div>
    </motion.div>
  );
};

export default ProjectsPage;
