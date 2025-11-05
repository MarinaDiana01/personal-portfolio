import GitHubIcon from "@mui/icons-material/GitHub";
import LanguageIcon from "@mui/icons-material/Language";
import "./ProjectCard.css";

const ProjectCard = ({
  project: { title, image, description, technologies, githubLink, liveDemo },
}) => {
  return (
    <div className="project-container">
      <div className="project-image-wrapper">
        <img
          className="project-image"
          src={image}
          alt={`Preview of ${title} project`}
          loading="lazy"
        />
        <div className="project-image-overlay flex-center">
          <a
            className="flex-center"
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`GitHub repository for ${title}`}
          >
            <GitHubIcon />
          </a>
          <a
            className="flex-center"
            href={liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Live demo ${title}`}
          >
            <LanguageIcon />
          </a>
        </div>
      </div>
      <div className="project-content">
        <h3 className="project-title">{title}</h3>
        <ul className="project-description">
          {description.map((desc, idx) => (
            <li key={idx}>{desc}</li>
          ))}
        </ul>
        <ul className="project-technologies">
          {technologies.map((tech) => (
            <li className="project-tech-item" key={tech.name}>
              <img src={tech.logo} alt="" />
              <span>{tech.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProjectCard;
