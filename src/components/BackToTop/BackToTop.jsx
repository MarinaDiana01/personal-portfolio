import { useState, useEffect } from "react";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import "./BackToTop.css";

const BackToTop = () => {
  const [isArrowUpVisible, setArrowUpVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 180) {
        setArrowUpVisible(true);
      } else {
        setArrowUpVisible(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className={`back-to-top-container ${isArrowUpVisible ? "show" : ""}`}>
      {isArrowUpVisible ? (
        <button
          className="flex-center"
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
        >
          <KeyboardArrowUpIcon />
        </button>
      ) : null}
    </div>
  );
};

export default BackToTop;
