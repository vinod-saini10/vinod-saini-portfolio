import { useEffect, useRef, useState } from "react";

/**
 * useIntersectionObserver — triggers fade-in animation when element enters viewport
 * @param {object} options - IntersectionObserver options
 * @returns {[ref, boolean]} - [ref to attach to element, isVisible boolean]
 */
export function useIntersectionObserver(options = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Stop observing after first intersection
          if (ref.current) observer.unobserve(ref.current);
        }
      },
      { threshold: 0.1, ...options }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return [ref, isVisible];
}
