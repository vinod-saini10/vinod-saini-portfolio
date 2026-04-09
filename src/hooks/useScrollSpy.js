import { useState, useEffect } from "react";

/**
 * useScrollSpy — tracks which section is currently in view
 * @param {string[]} sectionIds - array of section IDs to watch
 * @param {number} offset - offset from top in px (e.g. navbar height)
 * @returns {string} - currently active section ID
 */
export function useScrollSpy(sectionIds, offset = 100) {
  const [activeSection, setActiveSection] = useState(sectionIds[0]);

  useEffect(() => {
    const handleScroll = () => {
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && window.pageYOffset >= el.offsetTop - offset) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // call on mount

    return () => window.removeEventListener("scroll", handleScroll);
  }, [sectionIds, offset]);

  return activeSection;
}
