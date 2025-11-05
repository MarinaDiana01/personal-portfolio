import { useState, useEffect } from "react";
import ThemeSwitcher from "../ThemeSwitcher/ThemeSwitcher";
import SocialLinks from "../SocialLinks/SocialLinks";
import "./Navbar.css";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDelayedHidden, setIsDelayedHidden] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");

  const handleToggle = () => {
    if (isMenuOpen) {
      setTimeout(() => {
        setIsDelayedHidden(true);
      }, 380);
    } else {
      setIsDelayedHidden(false);
    }
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    setIsDelayedHidden(true);
  }, []);

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    document.body.classList.toggle("navbar-no-scroll", isMenuOpen);
  }, [isMenuOpen]);

  // Update active navbar link and URL on scroll
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            setActiveLink(id);
            history.replaceState(null, "", id);
          }
        });
      },
      {
        threshold: 0.3,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <nav
        className={`navbar-container flex-center ${
          isMenuOpen ? "" : "navbar-container-closed"
        } ${isDelayedHidden ? "navbar-container-delayed" : ""}`}
      >
        <div
          className={`hamburger-menu ${
            isMenuOpen ? "hamburger-menu-open" : ""
          }`}
          onClick={handleToggle}
          role="button"
          aria-expanded={isMenuOpen}
          aria-controls="navbar-links-list"
          aria-label={isMenuOpen ? "Close mobile menu" : "Open mobile menu"}
        >
          <div className="hamburger-menu-line"></div>
          <div className="hamburger-menu-line"></div>
          <div className="hamburger-menu-line"></div>
        </div>

        <ul
          className={`navbar-links ${
            isMenuOpen
              ? "navbar-links-visible"
              : isDelayedHidden
              ? "navbar-links-delayed"
              : "navbar-links-hidden"
          }`}
          id="navbar-links-list"
        >
          <li>
            <a
              className={activeLink === "#home" ? "active" : ""}
              href="#home"
              onClick={handleLinkClick}
            >
              Home
            </a>
          </li>
          <li>
            <a
              className={activeLink === "#about-me" ? "active" : ""}
              href="#about-me"
              onClick={handleLinkClick}
            >
              About me
            </a>
          </li>
          <li>
            <a
              className={activeLink === "#projects" ? "active" : ""}
              href="#projects"
              onClick={handleLinkClick}
            >
              Projects
            </a>
          </li>
          <li>
            <a
              className={activeLink === "#contact" ? "active" : ""}
              href="#contact"
              onClick={handleLinkClick}
            >
              Contact
            </a>
          </li>
        </ul>
        <ThemeSwitcher isMenuOpen={isMenuOpen} />
      </nav>
      {activeLink === "#contact" ? null : <SocialLinks />}
    </>
  );
};

export default Navbar;
