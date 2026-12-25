import Hero from "../sections/Hero";
import Domains from "../sections/Domains";
import Projects from "../sections/Projects";
import About from "../sections/About";
import { motion } from "framer-motion";

const Home = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
    <Hero />
    <Domains />
    <Projects featuredOnly />
    <About short />
  </motion.div>
);

export default Home;
