import React from 'react';
 
const ProjectCard = ({ project }) => {
  const {
    title,
    description,
    image,
    technologies,
    duree,
    demoUrl,
    githubUrl
  } = project;

  return (
    <div className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-300">
      {/* Image Section */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

        {/* Action buttons removed: demo & github links hidden on image */}

        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 text-xs font-medium text-white bg-black/40 backdrop-blur-sm border border-white/20 rounded-lg">
            {project.category}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          {/* Description (VISIBLE COMPLETE) */}
          <p className="text-white/70 text-sm mb-4 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, index) => (
            <span
              key={index}
              className="px-3 py-1 text-xs font-medium text-primary bg-primary/10 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* duree Section */}
        {duree && (
          <div className="flex items-center gap-2 pt-3 border-t border-white/10">

            <p className="text-sm font-medium text-[#F2B28D]">{duree}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;