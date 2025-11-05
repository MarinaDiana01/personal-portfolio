import "./Skills.css";

const Skills = ({ skills }) => {
  return (
    <div className="skills-container">
      {skills.map(({ id, name, logo }) => (
        <div
          key={id}
          className={`skill-container skill-item skill-${name
            .replaceAll(" ", "")
            .toLowerCase()}`}
        >
          <img className="skill-logo" src={logo} alt="" />
          <span>{name}</span>
        </div>
      ))}
    </div>
  );
};

export default Skills;
