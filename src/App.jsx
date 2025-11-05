import Navbar from "./components/Navbar/Navbar.jsx";
import Home from "./components/Home/Home.jsx";
import AboutMe from "./components/AboutMe/AboutMe.jsx";
import Projects from "./components/Projects/Projects.jsx";
import Contact from "./components/Contact/Contact.jsx";
import BackToTop from "./components/BackToTop/BackToTop.jsx";
import Footer from "./components/Footer/Footer.jsx";
import "./App.css";

const App = () => {
  return (
    <div className="portfolio-container">
      <header className="portfolio-header">
        <Navbar />
      </header>
      <main className="portfolio-main">
        <section id="home" className="section-spacing">
          <Home />
        </section>
        <section id="about-me" className="section-spacing">
          <AboutMe />
        </section>
        <section id="projects" className="section-spacing">
          <Projects />
        </section>
        <section id="contact" className="section-spacing">
          <Contact />
        </section>
      </main>
      <BackToTop />
      <Footer />
    </div>
  );
};

export default App;
