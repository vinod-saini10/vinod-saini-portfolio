import profileImg from "../assets/portimg.jpg";

const Hero = () => (
  <section className="bg-[#050b18] text-white overflow-hidden">
    <div className="max-w-6xl mx-auto px-6 pt-24 grid md:grid-cols-[1.15fr_.85fr] gap-6 items-end min-h-[500px]">
      <div className="pb-14 pt-8">
        <p className="text-blue-400 font-semibold mb-2">Hi, I&apos;m</p>
        <h1 className="text-5xl md:text-7xl font-bold leading-none">Vinod Saini</h1>
        <p className="text-lg md:text-xl mt-5">
          <span className="text-blue-400 font-semibold">Data &amp; AI Professional</span>
          <span className="text-slate-300"> | Turning data into reliable insights</span>
        </p>
        <p className="text-slate-300 mt-4 max-w-xl leading-relaxed">
          I build data analysis, machine learning and AI solutions — from clean data
          and pipelines to models, APIs and usable applications.
        </p>
        <div className="flex flex-wrap gap-4 mt-7">
          <a href={`${import.meta.env.BASE_URL}vinod_resume.pdf`} download="Vinod_Saini_Resume.pdf" className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-md font-semibold">Download Resume</a>
          <a href="https://github.com/vinod-saini10" target="_blank" rel="noreferrer" className="border border-slate-500 hover:border-white px-6 py-3 rounded-md font-semibold">View on GitHub</a>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 mt-8 text-sm text-slate-300">
          <span>✉ vinodsaini.bit@gmail.com</span>
          <span>⌖ Pune, Maharashtra</span>
          <a className="hover:text-white" href="https://www.linkedin.com/in/vinod-saini-37b71a25b/" target="_blank" rel="noreferrer">in LinkedIn</a>
        </div>
      </div>
      <div className="relative flex justify-center md:justify-end self-end">
        <div className="absolute right-2 top-16 w-64 h-64 opacity-50 [background-image:radial-gradient(circle,#2563eb_1.5px,transparent_1.5px)] [background-size:18px_18px]" />
        <img src={profileImg} alt="Vinod Saini" className="relative w-72 h-[390px] md:w-[340px] md:h-[430px] object-cover object-top [mask-image:linear-gradient(to_bottom,black_88%,transparent),linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] [mask-composite:intersect]" />
      </div>
    </div>
  </section>
);

export default Hero;
