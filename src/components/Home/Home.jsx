import profilePicture from "../../assets/home/profile-picture.jpg";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-container">
      <div className="home-wrapper">
        <div className="home-image">
          <img
            className="profile-picture"
            src={profilePicture}
            alt="Portrait of Marina-Diana Lungu"
            width={408}
            height={612}
            fetchpriority="high"
          />
        </div>
        <div className="home-content">
          <h3 className="home-greeting">
            Hi there
            <span className="wave" aria-label="Waving hand">
              👋🏻
            </span>
            ,
          </h3>
          <h1 className="home-name">I'm Marina-Diana Lungu</h1>
          <h2 className="home-role">Junior Frontend Developer</h2>
          <p className="home-description">
            I'm focused on expanding and applying my frontend skills to build
            responsive, intuitive and user-friendly websites.
          </p>

          <div className="home-buttons">
            <a className="home-contact-button" href="#contact">
              Contact me
            </a>
            <a
              className="home-download-button"
              href="/files/lungu-marina-diana-cv.pdf"
              download
            >
              Download CV
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Down Button */}
      <a
        className="home-scroll-container"
        href="#about-me"
        aria-label="Scroll to About Me"
      >
        <div className="home-scroll-mouse"></div>
        <span className="home-scroll-arrow"></span>
      </a>
    </div>
  );
};

export default Home;
