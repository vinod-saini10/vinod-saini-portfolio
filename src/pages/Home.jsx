import Hero from "../sections/Hero";
import Projects from "../sections/Projects";
import { motion } from "framer-motion";

const Home = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
    <Hero />
    <Projects featuredOnly />
  </motion.div>
);

export default Home;
