import React from 'react';
import { skills } from "../../data/skills";
import * as Icons from 'lucide-react';
import FadeIn from "../animations/Fadein";

const Skills = () => {
  // Categorize skills
  const skillCategories = {
    'Programming Languages': [
      skills.find(s => s.name === 'Java'),
      skills.find(s => s.name === 'Python'),
      skills.find(s => s.name === 'C'),
      skills.find(s => s.name === 'C++'),
      skills.find(s => s.name === 'JavaScript'),
      skills.find(s => s.name === 'PHP'),
      skills.find(s => s.name === 'Dart'),
    ].filter(Boolean),

    'Web Development': [
      skills.find(s => s.name === 'HTML/CSS'),
      skills.find(s => s.name === 'Bootstrap'),
      skills.find(s => s.name === 'TailwindCSS'),
      skills.find(s => s.name === 'Next.js'),
      skills.find(s => s.name === 'React.js'),
      skills.find(s => s.name === 'Node.js'),
      skills.find(s => s.name === 'Express.js'),
      skills.find(s => s.name === 'Laravel'),
      skills.find(s => s.name === 'Spring Boot'),
      skills.find(s => s.name === 'Flask'),
      skills.find(s => s.name === 'FastAPI'),
      skills.find(s => s.name === 'REST API'),
      skills.find(s => s.name === 'Supabase'),
      skills.find(s => s.name === 'i18next'),
      skills.find(s => s.name === 'JWT'),
      skills.find(s => s.name === 'Leaflet'),
      skills.find(s => s.name === 'Flutter'),
    ].filter(Boolean),

    'Desktop Development': [
      skills.find(s => s.name === 'JavaFX'),
      skills.find(s => s.name === 'Swing'),
      skills.find(s => s.name === 'Tkinter'),
      skills.find(s => s.name === 'Qt Designer'),
      skills.find(s => s.name === 'Scene Builder'),
    ].filter(Boolean),

    'Systems & Networking': [
      skills.find(s => s.name === 'Linux'),
      skills.find(s => s.name === 'Administration DB'),
      skills.find(s => s.name === 'Configuration réseau'),
    ].filter(Boolean),

    'Databases': [
      skills.find(s => s.name === 'MySQL'),
      skills.find(s => s.name === 'PostgreSQL'),
      skills.find(s => s.name === 'SQLite'),
      skills.find(s => s.name === 'Supabase'),
      skills.find(s => s.name === 'Firebase'),
      skills.find(s => s.name === 'NoSQL'),
    ].filter(Boolean),

    'Modeling & Design': [
      skills.find(s => s.name === 'UML'),
      skills.find(s => s.name === 'MERISE'),
    ].filter(Boolean),

    // Merge Tools & Environments into a single category
    'Tools': [
      // Tools
      skills.find(s => s.name === 'Git'),
      skills.find(s => s.name === 'VS Code'),
      skills.find(s => s.name === 'Eclipse'),
      skills.find(s => s.name === 'Postman'),
      skills.find(s => s.name === 'PowerBI'),
      skills.find(s => s.name === 'Unity 3D'),
      skills.find(s => s.name === 'Meta Developer Platform'),
      skills.find(s => s.name === 'OpenCV'),
      // Environments
      skills.find(s => s.name === 'XAMPP'),
      skills.find(s => s.name === 'phpMyAdmin'),
      skills.find(s => s.name === 'VirtualBox'),
      skills.find(s => s.name === 'n8n'),
      skills.find(s => s.name === 'Inno Setup'),
      skills.find(s => s.name === 'ngrok'),
      skills.find(s => s.name === 'EmailJS'),
      skills.find(s => s.name === 'Docker'),
      skills.find(s => s.name === 'Railway'),
      skills.find(s => s.name === 'Vercel'),
    ].filter(Boolean),
  };

  const getProficiencyLevel = (level) => {
    const levels = {
      'Expert': 95,
      'Advanced': 80,
      'Intermediate': 65,
      'Beginner': 40,
    };
    return levels[level] || 50;
  };

  const getLevelColor = (level) => {
    const colors = {
      'Expert': 'text-[#8C310F] bg-[#8C310F]/20 border-[#8C310F]/30',
      'Advanced': 'text-[#A6511F] bg-[#A6511F]/20 border-[#A6511F]/30',
      'Intermediate': 'text-[#CA814E] bg-[#CA814E]/20 border-[#CA814E]/30',
      'Beginner': 'text-gray-400 bg-gray-500/20 border-gray-500/30',
    };
    return colors[level] || 'text-gray-400 bg-gray-500/20 border-gray-500/30';
  };

  return (
    <section id="skills" className="relative py-20 bg-black overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn delay={100}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-6">
              <Icons.Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">My Expertise</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-normal text-white mb-4">
              Skills & Technologies
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              A comprehensive overview of my technical skills and proficiency levels
            </p>
          </div>
        </FadeIn>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {
            (() => {
 
              const displayNames = {
                Languages: 'Programming Languages',
                Frontend: 'Frontend Development',
                Backend: 'Backend Development',
                MobileDesktop: 'Mobile & Desktop Development',
                Database: 'Databases',
                AIData: 'AI & Computer Vision',
                DataBI: 'Data & Business Intelligence',
                DevOps: 'DevOps & Deployment',
                Tools: 'Development Tools & Platforms',
                Environments: 'Development Environments',
                Systems: 'Systems & Networking',
                Modeling: 'Modeling & Design',
                Productivity: 'Office & Productivity Tools',
              };


              const categoriesOrder = Object.keys(displayNames);
              const skillCategoriesDynamic = {};
              categoriesOrder.forEach(cat => {
                skillCategoriesDynamic[cat] = skills.filter(s => s.category === cat);
              });

              // Distribute categories across 3 columns trying to balance total item counts
              const columns = [[], [], []];
              const columnCounts = [0, 0, 0];

              categoriesOrder.forEach(cat => {
                const count = skillCategoriesDynamic[cat].length;
                if (count === 0) return;
                let minIndex = 0;
                for (let i = 1; i < 3; i++) {
                  if (columnCounts[i] < columnCounts[minIndex]) minIndex = i;
                }
                columns[minIndex].push(cat);
                columnCounts[minIndex] += count;
              });

              return columns.map((colCategories, colIndex) => (
                <div className="space-y-8" key={colIndex}>
                  {colCategories.map((category, index) => {
                    const categorySkills = skillCategoriesDynamic[category];
                    if (!categorySkills || categorySkills.length === 0) return null;
                    return (
                      <FadeIn key={category} delay={index * 100}>
                        <div className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all">
                          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                            <div className="w-1 h-8 bg-linear-to-b from-primary/30 to-primary/10" />
                            <h3 className="text-xl font-medium text-white">{displayNames[category] || category}</h3>
                          </div>
                          <div className="space-y-5">
                            {categorySkills.map((skill) => {
                              const IconComponent = Icons[skill.icon] || Icons.Code2;
                              const proficiency = getProficiencyLevel(skill.level);
                              return (
                                <div key={skill.id} className="space-y-2 group relative">
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                      <div className="p-2 bg-white/5 rounded-lg">
                                        <IconComponent className="w-4 h-4 text-primary" />
                                      </div>
                                      <div>
                                        <div className="text-sm font-medium text-white">{skill.name}</div>
                                        <div className="text-xs text-white/50">{skill.experience}</div>
                                      </div>
                                    </div>
                                    <span className={`text-xs px-2 py-1 rounded-full border ${getLevelColor(skill.level)}`}>
                                      {skill.level}
                                    </span>
                                  </div>
                                  <div className="relative h-1.5 bg-white/5 rounded-full overflow-hidden">
                                    <div
                                      className="absolute top-0 left-0 h-full bg-linear-to-r from-primary/10 to-primary/80 rounded-full transition-all duration-1000 ease-out"
                                      style={{ width: `${proficiency}%` }}
                                    />
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </FadeIn>
                    );
                  })}
                </div>
              ));
            })()
          }
        </div>
      </div>
    </section>
  );
};

export default Skills;