import React from 'react';

/**
 * A card component representing a single project.  It displays the project
 * title, timeline, description, a list of technology tags and optional links.
 */
const ProjectCard = ({ project }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
      <div className="p-6 flex-grow">
        <h3 className="text-2xl font-semibold text-primary mb-1">
          {project.title}
        </h3>
        {project.timeline && (
          <p className="text-sm text-gray-500 italic mb-3">{project.timeline}</p>
        )}
        <p className="text-gray-700 mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs bg-primary text-white px-2 py-1 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
      {project.link && (
        <div className="p-4 border-t border-gray-200">
          <a
            href={project.link}
            className="text-secondary font-semibold hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit Project
          </a>
        </div>
      )}
    </div>
  );
};

export default ProjectCard;
