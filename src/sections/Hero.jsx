import { Link } from "react-router-dom";
import profileImg from "../assets/portimg.jpg";

const Hero = () => (
  <section className="bg-[#050b18] text-white">
    <div className="container mx-auto px-6 pt-32 pb-16 grid md:grid-cols-[1.15fr_.85fr] gap-12 items-center">
      <div>
        <p className="text-blue-400 font-semibold mb-3">Hi, I&apos;m</p>
        <h1 className="text-5xl md:text-7xl font-bold leading-tight">Vinod Saini</h1>
        <p className="text-xl md:text-2xl mt-4">
          <span className="text-blue-400 font-semibold">Data &amp; AI Professional</span>
          <span className="text-slate-300"> | Turning data into useful products</span>
        </p>
        <p className="text-slate-300 mt-5 max-w-2xl leading-relaxed">
          Data analysis, machine learning, AI applications, data pipelines and APIs —
          built end to end with Python, SQL and modern web tools.
        </p>
        <div className="flex flex-wrap gap-4 mt-8">
          <a href={`${import.meta.env.BASE_URL}vinod_resume.pdf`} download="Vinod_Saini_Resume.pdf" className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-lg font-semibold">
            Download Resume
          </a>
          <Link to="/projects" className="border border-slate-500 hover:border-white px-6 py-3 rounded-lg font-semibold">
            View Projects
          </Link>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 mt-8 text-sm text-slate-300">
          <span>Pune, Maharashtra</span>
          <a className="hover:text-white" href="https://github.com/vinod-saini10" target="_blank" rel="noreferrer">GitHub</a>
          <a className="hover:text-white" href="https://www.linkedin.com/in/vinod-saini-37b71a25b/" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
      <div className="flex justify-center md:justify-end">
        <img src={profileImg} alt="Vinod Saini" className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-3xl border border-blue-500/30 shadow-2xl" />
      </div>
    </div>
  </section>
);

export default Hero;
