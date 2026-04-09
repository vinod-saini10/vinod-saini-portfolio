import dsImage from "../assets/image-ds.webp";
import SocialIcons from "../components/common/SocialIcons";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

const infoItems = [
  { icon: "ri-map-pin-line", label: "Location", value: "Pune, Maharashtra" },
  { icon: "ri-mail-line", label: "Email", value: "vinodsaini.bit@gmail.com" },
  { icon: "ri-phone-line", label: "Phone", value: "6367665737" },
  { icon: "ri-graduation-cap-line", label: "Education", value: "MCA (Data Science)" },
];

/**
 * About — Bio card on left, decorative image on right
 */
const About = ({ short = false }) => {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-pink-50 dark:from-slate-900 dark:to-slate-800 transition-colors duration-500">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold gradient-text mb-4 text-3d dark:text-shadow-none">
            About Me
          </h2>
          <p className="text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">
            Get to know the person behind the code and data
          </p>
        </div>

        <div
          ref={ref}
          className={`flex flex-col lg:flex-row items-center gap-12 transition-all duration-700 ${isVisible ? "section-visible" : "section-hidden"
            }`}
        >
          {/* Left — Info Card */}
          <div className="lg:w-1/2 order-2 lg:order-1">
            <div className="bg-white dark:bg-slate-800/80 p-8 rounded-2xl shadow-xl border border-transparent dark:border-slate-700">
              <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
                Hello, I'm Vinod Kumar Saini
              </h3>
              <p className="text-gray-600 dark:text-slate-300 mb-6 leading-relaxed">
                Second-year MCA student at Pimpri Chinchwad University, focused on building a career in Data Science..
              </p>
              <p className="text-gray-600 dark:text-slate-300 mb-6 leading-relaxed">
                Experienced in data preprocessing, EDA, and predictive modeling using Python and SQL.
                Skilled in building data-driven solutions with Pandas, NumPy, and Scikit-learn, and creating dashboards in Power BI.
                Focused on ensemble models (Random Forest, XGBoost) with structured workflows using Git and GitHub.

              </p>

              {/* Info Grid - Hidden in short mode */}
              {!short && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    {infoItems.map((item) => (
                      <div key={item.label} className="flex items-center gap-3 group">
                        <div className="w-10 h-10 flex items-center justify-center bg-primary/10 dark:bg-blue-500/10 rounded-full flex-shrink-0 group-hover:scale-110 transition-transform">
                          <i className={`${item.icon} text-primary dark:text-blue-400`}></i>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 dark:text-slate-500">{item.label}</p>
                          <p className="font-medium text-gray-800 dark:text-slate-200">{item.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Social Links */}
                  <SocialIcons />
                </>
              )}
            </div>
          </div>

          {/* Right — Image with decorators */}
          <div className="lg:w-1/2 order-1 lg:order-2">
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/20 dark:bg-blue-500/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary/20 dark:bg-slate-500/10 rounded-full blur-2xl"></div>
              <img
                src={dsImage}
                alt="Data Science Illustration"
                className="w-full h-auto rounded-2xl shadow-2xl relative z-10 object-cover dark:border dark:border-slate-700 dark:opacity-80"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
