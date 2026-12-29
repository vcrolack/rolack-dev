import { useState, useEffect } from "react";
import { MOBILE_MAX_WIDTH } from "@/styles/breakpoints";

export const useScreenSize = () => {
  const [width, setWidth] = useState(window.innerWidth);
  const [height, setHeight] = useState(window.innerHeight);

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
      setHeight(window.innerHeight);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return { height, width, isMobile: width <= MOBILE_MAX_WIDTH };
};
