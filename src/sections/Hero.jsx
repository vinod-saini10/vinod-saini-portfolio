import { Link } from "react-router-dom";
import profileImg from "../assets/portimg.jpg";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

/**
 * Hero — Landing section with profile image carousel (2-second interval)
 */
const Hero = () => {
  const [ref, isVisible] = useIntersectionObserver();
  // Single profile image (portimg.jpg)

  return (
    <section
      id="home"
      className="hero-bg min-h-screen pt-12 md:pt-20 flex items-center relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-white dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-500"
    >
      {/* Decorative Blur blobs - for extra polish in dark mode */}
      <div className="absolute top-1/4 -left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl opacity-50 dark:opacity-20 animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-10 w-72 h-72 bg-purple-400/20 rounded-full blur-3xl opacity-50 dark:opacity-20 animate-pulse transition-delay-1000"></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-white/40 dark:bg-slate-900/40 pointer-events-none"></div>

      <div
        ref={ref}
        className={`container mx-auto px-6 py-12 md:py-20 relative z-10 transition-all duration-700 ${
          isVisible ? "section-visible" : "section-hidden"
        }`}
      >
        <div className="flex flex-col md:flex-row items-center">
          {/* Left — Text */}
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 dark:text-white leading-tight">
              Aspiring <span className="shine-text">Data Scientist</span> |{" "}
              <br className="hidden md:block" />
            </h1>
            <p className="text-lg md:text-xl text-gray-700 dark:text-slate-300 mb-8 max-w-lg">
              I am a Data Professional, building data-driven solutions using
              Python, Machine Learning, and data visualization to solve
              real-world problems.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/projects"
                className="bg-primary text-white px-8 py-3 rounded-button font-medium shadow-lg hover:shadow-primary/30 hover:scale-105 hover:brightness-110 transition-all duration-300 whitespace-nowrap button-3d text-center"
              >
                Explore Portfolio
              </Link>
              <Link
                to="/contact"
                className="bg-white dark:bg-slate-800 text-primary dark:text-blue-400 border-2 border-primary dark:border-blue-400 px-8 py-3 rounded-button font-medium shadow-lg hover:bg-primary hover:text-white dark:hover:bg-blue-500 dark:hover:text-white hover:scale-105 transition-all duration-300 whitespace-nowrap button-3d text-center"
              >
                Contact Me
              </Link>
            </div>
          </div>

          {/* Right — Profile Image */}
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 group animate-float">
              {/* Outer Glow / Background Bloom */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-blue-500 to-purple-600 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>

              {/* Main Gradient Ring Container */}
              <div className="absolute inset-0 p-[4px] bg-gradient-to-tr from-primary via-blue-500 to-purple-600 rounded-full shadow-[0_0_40px_rgba(30,64,175,0.25)] group-hover:shadow-[0_0_60px_rgba(30,64,175,0.45)] transition-all duration-500 group-hover:scale-105">
                {/* Middle layer: theme-aware background + responsive padding */}
                <div className="w-full h-full rounded-full p-3 md:p-4 lg:p-5 bg-white dark:bg-gray-900 flex items-center justify-center">
                  {/* Inner layer: actual image container (transparent, overflow-hidden to keep perfect circle) */}
                  <div className="w-full h-full rounded-full overflow-hidden bg-transparent">
                    <img
                      src={profileImg}
                      alt="Vinod Kumar Saini"
                      className="w-full h-full object-cover rounded-full"
                      style={{ filter: "contrast(1.03) saturate(1.02)" }}
                    />
                  </div>
                </div>
              </div>

              {/* Decorative Accent Ring */}
              <div className="absolute inset-[-12px] border-2 border-primary/10 dark:border-blue-400/10 rounded-full animate-[spin_10s_linear_infinite] pointer-events-none"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
