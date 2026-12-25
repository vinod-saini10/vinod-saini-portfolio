import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-[#050b18] text-white">
    <div className="container mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
      <div>
        <h3 className="font-bold mb-3">About Me</h3>
        <p className="text-sm text-slate-300 leading-relaxed">MCA Data Science student building practical solutions across data analysis, ML, AI, pipelines and APIs.</p>
        <Link to="/contact" className="inline-block mt-4 bg-blue-600 px-4 py-2 rounded-md text-sm font-semibold">Let&apos;s Connect →</Link>
      </div>
      <div>
        <h3 className="font-bold mb-3">Tech Stack</h3>
        <p className="text-sm text-slate-300 leading-7">Python · SQL · Pandas · Power BI<br />Scikit-learn · XGBoost · PyTorch · BERT<br />Flask · FastAPI · React · Git/GitHub</p>
      </div>
      <div>
        <h3 className="font-bold mb-3">Education</h3>
        <p className="text-sm text-slate-300 leading-7">MCA — Data Science<br />Pimpri Chinchwad University</p>
      </div>
    </div>
    <div className="border-t border-slate-800">
      <div className="container mx-auto px-6 py-4 text-xs text-slate-400 flex flex-wrap justify-between gap-2">
        <span>© 2026 Vinod Saini. All rights reserved.</span>
        <span>Data Analysis · Data Science · ML · AI · Data Engineering</span>
      </div>
    </div>
  </footer>
);

export default Footer;
