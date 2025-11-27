import React from 'react';
import projects from '../data/projects.js';
import ProjectCard from './ProjectCard.jsx';

/**
 * The Projects section displays a grid of project cards.  Projects are loaded
 * from src/data/projects.js and rendered using the ProjectCard component.
 */
const Projects = () => {
  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-dark mb-8">
          Our Projects
        </h2>
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
