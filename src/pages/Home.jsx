import Hero from "../sections/Hero";
import About from "../sections/About";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      <About short={true} />
    </motion.div>
  );
};

export default Home;
