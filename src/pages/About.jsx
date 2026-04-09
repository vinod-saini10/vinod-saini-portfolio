import AboutSection from "../sections/About";
import AITools from "../sections/AITools";
import { motion } from "framer-motion";

const AboutPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <AboutSection />
      <AITools />
    </motion.div>
  );
};

export default AboutPage;
