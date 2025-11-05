import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { useMediaQuery } from "react-responsive";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./Projects.css";
import { projects } from "../Projects/projects";
import ProjectCard from "../ProjectCard/ProjectCard";

const Projects = () => {
  const isTablet = useMediaQuery({ query: "(max-width: 992px)" });

  return (
    <>
      <div className="section-title-container">
        <h2 className="section-title">Projects</h2>
        <div className="section-title-line-container">
          <div className="section-title-line"></div>
        </div>
      </div>
      <p className="section-content">
        Explore a range of projects that capture the essence of my development
        journey, each highlighting different knowledge and skills I've acquired.
        These projects reflect the continuous evolution in the field and the
        experience gained.
      </p>
      <Swiper
        modules={[Navigation, Pagination]}
        pagination={isTablet ? { clickable: true } : false}
        navigation={!isTablet}
        breakpoints={{
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {projects.map((project) => (
          <SwiperSlide key={project.id}>
            <ProjectCard project={project} />
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
};

export default Projects;
