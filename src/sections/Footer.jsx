import { Link, NavLink } from "react-router-dom";
import { navLinks } from "../utils/constants";
import SocialIcons from "../components/common/SocialIcons";

/**
 * Footer — Refactored for routing and professional social icons
 */
const Footer = () => {
  return (
    <footer className="bg-gray-900 dark:bg-slate-950 text-white py-16 transition-colors duration-500 border-t border-gray-800 dark:border-slate-800 relative z-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Logo & Bio Column */}
          <div className="flex flex-col items-center md:items-start">
            <Link
              to="/"
              className="font-['Pacifico'] text-3xl text-blue-500 mb-6"
            >
              Vinod Saini
            </Link>
            <p className="text-gray-400 dark:text-slate-400 text-center md:text-left max-w-xs mb-6">
              MCA Data Science student specializing in Machine Learning,
              transforming data into impactful stories.
            </p>
            <SocialIcons />
          </div>

          {/* Quick Links Column */}
          <div className="flex flex-col items-center">
            <h3 className="text-xl font-bold mb-6 text-white">Quick Links</h3>
            <div className="grid grid-cols-2 gap-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link}
                  to={link === "Home" ? "/" : `/${link.toLowerCase()}`}
                  className="text-gray-400 dark:text-slate-400 hover:text-blue-400 transition-colors text-sm font-medium"
                >
                  {link}
                </NavLink>
              ))}
            </div>
          </div>

          {/* Newsletter / Contact Hint Column */}
          <div className="flex flex-col items-center md:items-end">
            <h3 className="text-xl font-bold mb-6 text-white">Let's Connect</h3>
            <p className="text-gray-400 dark:text-slate-400 text-center md:text-right mb-6">
              Open for collaboration and remote opportunities.
            </p>
            <Link
              to="/contact"
              className="bg-primary hover:bg-blue-600 text-white px-8 py-3 rounded-button font-medium transition-all shadow-lg hover:shadow-xl hover:scale-105"
            >
              Get In Touch
            </Link>
          </div>
        </div>

        <hr className="border-gray-800 dark:border-slate-800 mb-8" />

        {/* Bottom row: copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 dark:text-slate-500 text-sm text-center md:text-left">
            © 2025 Vinod Kumar Saini. All rights reserved.{" "}
            <br className="md:hidden" />
            <span className="hidden md:inline mx-2">•</span>
            Designed for Data Science Excellence
          </p>
          <p className="text-gray-500 dark:text-slate-500 text-sm flex items-center gap-2">
            Built with <i className="ri-heart-fill text-red-500"></i>for
            data-driven solutions and real-world impact
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
