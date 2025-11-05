import ComputerIcon from "@mui/icons-material/Computer";
import "./Experience.css";

const Experience = ({ experiences }) => {
  return (
    <>
      {experiences.map(({ id, title, company, period, type, tasks }) => (
        <div key={id} className={`experience-${type}`}>
          <div className="career-header">
            <div className="career-icon" aria-hidden="true">
              <ComputerIcon />
            </div>
            {type === "internship" ? <div className="line"></div> : null}
            <div>
              <h4 className="career-title">{title}</h4>
              <p className="career-dates">
                {company} | {period}
              </p>
            </div>
          </div>
          <ul className="experience-description">
            {tasks.map((task, taskIndex) => (
              <li key={taskIndex} className={`delay-${type}-${taskIndex}`}>
                {task}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
};

export default Experience;
