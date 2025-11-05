import { useState } from "react";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import CloseIcon from "@mui/icons-material/Close";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import GitHubIcon from "@mui/icons-material/GitHub";
import InstagramIcon from "@mui/icons-material/Instagram";
import EmailIcon from "@mui/icons-material/Email";
import "./SocialLinks.css";

const SocialLinks = () => {
  const [areLinksVisible, setLinksVisible] = useState(false);

  const handleToggleLinks = () => {
    setLinksVisible(!areLinksVisible);
  };

  return (
    <div className="social-links-container">
      <button
        className="social-links-button"
        onClick={handleToggleLinks}
        type="button"
        aria-expanded={areLinksVisible}
        aria-controls="social-links-list"
        aria-label={areLinksVisible ? "Hide social links" : "Show social links"}
      >
        {areLinksVisible ? <CloseIcon /> : <MoreHorizIcon />}
      </button>
      <ul
        id="social-links-list"
        className={`social-links-list ${areLinksVisible ? "visible" : ""}`}
      >
        <li>
          <a
            href="https://www.linkedin.com/in/marina-diana-lungu-frontend"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Marina Diana LinkedIn profile"
          >
            <LinkedInIcon />
          </a>
        </li>
        <li>
          <a
            href="https://wa.me/40756884495"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact Marina Diana on WhatsApp"
          >
            <WhatsAppIcon />
          </a>
        </li>
        <li>
          <a
            href="https://github.com/MarinaDiana01"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Marina Diana GitHub profile"
          >
            <GitHubIcon />
          </a>
        </li>
        <li>
          <a
            href="https://www.instagram.com/marina.diana01/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Marina Diana Instagram profile"
          >
            <InstagramIcon />
          </a>
        </li>
        <li>
          <a
            href="mailto: marinadiana1999@yahoo.com"
            aria-label="Send email to Marina Diana"
          >
            <EmailIcon />
          </a>
        </li>
      </ul>
      <div className="social-links-line"></div>
    </div>
  );
};

export default SocialLinks;
