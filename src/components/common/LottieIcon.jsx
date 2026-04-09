import Lottie from "lottie-react";
import { useEffect, useRef, useState } from "react";

/**
 * LottieIcon — Professional animated icon loader
 * Supports both local JSON and remote URLs
 */
const LottieIcon = ({ animationData, isHovered, className = "" }) => {
  const lottieRef = useRef(null);
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (typeof animationData === "string") {
      // If it's a URL, fetch the JSON
      fetch(animationData)
        .then((res) => {
          if (!res.ok) throw new Error("Failed to load Lottie");
          return res.json();
        })
        .then((json) => setData(json))
        .catch((err) => {
          console.error("Lottie Load Error:", err);
          setError(true);
        });
    } else {
      // If it's already an object, use it directly
      setData(animationData);
    }
  }, [animationData]);

  useEffect(() => {
    if (lottieRef.current) {
      lottieRef.current.setSpeed(isHovered ? 1.5 : 1);
    }
  }, [isHovered]);

  if (error) return <div className="text-red-500 text-xs">!</div>;
  if (!data) return <div className="w-full h-full bg-gray-100 dark:bg-slate-700 animate-pulse rounded-full" />;

  return (
    <div className={`flex items-center justify-center transition-all duration-300 ${className}`}>
      <Lottie
        lottieRef={lottieRef}
        animationData={data}
        loop={true}
        autoplay={true}
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
};

export default LottieIcon;
