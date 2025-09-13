import React from 'react';
import { miniProjects, completeProjects } from '../constant';
import ProjectCarousel from './ProjectCarousel';

const Projects: React.FC = () => {
  return (
    <>
      <ProjectCarousel title="Mini Projects" projects={miniProjects} />
      <ProjectCarousel title="Complete Projects" projects={completeProjects} />
    </>
  );
};

export default Projects;
