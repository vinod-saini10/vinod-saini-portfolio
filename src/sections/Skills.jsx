const groups = [
  ["Programming & Data", ["Python", "SQL", "Pandas", "NumPy", "MySQL", "Power BI"]],
  ["Machine Learning", ["Scikit-learn", "XGBoost", "Random Forest", "Feature Engineering", "Model Evaluation"]],
  ["AI / ML", ["PyTorch", "Hugging Face", "BERT", "BLIP", "NLP", "Computer Vision"]],
  ["Engineering & Apps", ["Flask", "FastAPI", "React", "REST APIs", "Streamlit", "Git/GitHub"]],
];

const Skills = () => (
  <section id="skills" className="py-16 bg-white dark:bg-slate-900">
    <div className="container mx-auto px-6">
      <p className="text-blue-600 font-bold tracking-widest text-sm">TECH STACK</p>
      <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-8 dark:text-white">Skills by Domain</h2>
      <div className="grid md:grid-cols-2 gap-5">
        {groups.map(([title, items]) => (
          <article key={title} className="border border-slate-200 dark:border-slate-700 rounded-2xl p-6 bg-slate-50 dark:bg-slate-800">
            <h3 className="font-bold text-xl dark:text-white">{title}</h3>
            <div className="flex flex-wrap gap-2 mt-4">
              {items.map((item) => <span key={item} className="px-3 py-1 rounded-full bg-blue-50 dark:bg-slate-700 text-blue-700 dark:text-blue-300 text-sm font-semibold">{item}</span>)}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
