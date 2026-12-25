const domains = [
  ["Data Analyst", "SQL, Python, Pandas, Power BI, EDA, dashboards"],
  ["Data Scientist", "Feature engineering, Random Forest, XGBoost, evaluation"],
  ["ML Engineer", "Flask/FastAPI, Streamlit, React, model deployment"],
  ["AI / ML Engineer", "BERT, BLIP, NLP, computer vision, Generative AI"],
  ["Data Engineering", "MySQL, APIs, data cleaning, preprocessing pipelines"],
];

const Domains = () => (
  <section className="py-16 bg-white dark:bg-slate-900">
    <div className="container mx-auto px-6">
      <p className="text-blue-600 font-bold tracking-widest text-sm">WHAT I DO</p>
      <h2 className="text-3xl md:text-4xl font-bold mt-2 dark:text-white">One portfolio. Five data domains.</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-8">
        {domains.map(([title, text]) => (
          <article key={title} className="border border-slate-200 dark:border-slate-700 rounded-2xl p-5 bg-slate-50 dark:bg-slate-800">
            <h3 className="font-bold text-lg dark:text-white">{title}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">{text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Domains;
