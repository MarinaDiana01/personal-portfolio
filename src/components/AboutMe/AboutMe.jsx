import { useState } from "react";
import Skills from "../Skills/Skills.jsx";
import Experience from "../Experience/Experience.jsx";
import Education from "../Education/Education.jsx";
import { skills } from "../Skills/skills.js";
import { experiences } from "../Experience/experiences.js";
import { education } from "../Education/education.js";
import "./AboutMe.css";

const AboutMe = () => {
  const [activeTab, setActiveTab] = useState("skills");

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  return (
    <>
      <div className="section-title-container">
        <h2 className="section-title">About me</h2>
        <div className="section-title-line-container">
          <div className="section-title-line"></div>
        </div>
      </div>
      <p className="section-content">
        I am an enthusiastic Junior Frontend Developer with keen attention to
        detail and a strong knowledge of HTML5, CSS3, and JavaScript. I have
        developed interactive and responsive web applications using React.js,
        Next.js, and Bootstrap, delivering modern and functional interfaces.
        Eager to work in a dynamic environment where I can enhance and utilize
        my frontend development skills by contributing to innovative projects
        that improve user experience. I possess strong adaptability and teamwork
        skills, which are essential for delivering high-quality projects.
      </p>
      <div className="about-tabs-container" role="tablist">
        <button
          id="tab-skills"
          className={`${activeTab === "skills" ? "active" : ""}`}
          type="button"
          onClick={() => handleTabClick("skills")}
          role="tab"
          aria-selected={activeTab === "skills" ? "true" : "false"}
          aria-controls="panel-skills"
        >
          Skills
        </button>
        <button
          id="tab-experience"
          className={`${activeTab === "experience" ? "active" : ""}`}
          type="button"
          onClick={() => handleTabClick("experience")}
          role="tab"
          aria-selected={activeTab === "experience" ? "true" : "false"}
          aria-controls="panel-experience"
        >
          Experience
        </button>
        <button
          id="tab-education"
          className={`${activeTab === "education" ? "active" : ""}`}
          type="button"
          onClick={() => handleTabClick("education")}
          role="tab"
          aria-selected={activeTab === "education" ? "true" : "false"}
          aria-controls="panel-education"
        >
          Education
        </button>
      </div>
      <div className="tab-content">
        <div
          id="panel-skills"
          hidden={activeTab !== "skills"}
          role="tabpanel"
          aria-labelledby="tab-skills"
        >
          <Skills skills={skills} />
        </div>

        <div
          id="panel-experience"
          hidden={activeTab !== "experience"}
          role="tabpanel"
          aria-labelledby="tab-experience"
        >
          <Experience experiences={experiences} />
        </div>

        <div
          id="panel-education"
          hidden={activeTab !== "education"}
          role="tabpanel"
          aria-labelledby="tab-education"
        >
          <Education education={education} />
        </div>
      </div>
    </>
  );
};

export default AboutMe;
