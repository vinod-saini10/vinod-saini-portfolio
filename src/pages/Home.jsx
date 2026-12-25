import Hero from "../sections/Hero";
import About from "../sections/About";
import Skills from "../sections/Skills";
import Projects from "../sections/Projects";
import Experience from "./Experience";
import Education from "./Education";
import Certificates from "./Certificates";
import Contact from "../sections/Contact";
import { motion } from "framer-motion";

const Home = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
    <Hero />
    <About />
    <Skills />
    <Projects />
    <Experience />
    <Education />
    <Certificates />
    <Contact />
  </motion.div>
);

export default Home;
