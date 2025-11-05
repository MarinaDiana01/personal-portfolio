import SchoolIcon from "@mui/icons-material/School";
import "./Education.css";

const Education = ({ education }) => {
  return (
    <>
      {education.map(
        ({ id, degree, fieldOfStudy, institution, period, location, type }) => (
          <div
            key={id}
            className={`career-header education-header delay-${type}`}
          >
            <div className="career-icon" aria-hidden="true">
              <SchoolIcon />
            </div>
            {type !== "highschool" ? <div className="line"></div> : null}
            <div>
              <h4 className="career-title">{`${degree} - ${fieldOfStudy}`}</h4>
              <p className="career-dates">
                {institution} | {location}
              </p>
              <p className="education-period">{period}</p>
            </div>
          </div>
        )
      )}
    </>
  );
};

export default Education;
