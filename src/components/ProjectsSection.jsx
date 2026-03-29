import React from 'react';
import { Rocket, Github, ExternalLink, ArrowUpRight } from 'lucide-react';
import { resumeData } from '../data/index.js';
import expenseImage from '../assets/Expense.webp';
import vertxImage from '../assets/Mobis_files/202602030838284690.jpg';

const ProjectsSection = () => {
  const { projects } = resumeData;

  const projectEmojis = ['🛒', '📊', '☁️', '💳'];

  return (
    <section className="mb-16">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-10">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-violet-500 blur-xl opacity-50"></div>
          <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 shadow-lg flex items-center justify-center">
            <Rocket size={24} className="text-white" />
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Projects</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 via-violet-500 to-purple-500 rounded-full mt-2"></div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <div key={index} className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/0 via-violet-500/0 to-purple-500/0 group-hover:from-blue-500/20 group-hover:via-violet-500/20 group-hover:to-purple-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 hover:border-violet-500/30 rounded-2xl overflow-hidden hover:scale-[1.02] transition-all duration-300 backdrop-blur-xl">
              {/* Project Image/Icon Section */}
              <div className="relative h-48 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center group-hover:from-blue-500/10 group-hover:via-violet-500/10 group-hover:to-purple-500/10 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-violet-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute top-4 left-4 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl"></div>
                  <div className="absolute bottom-4 right-4 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl"></div>
                </div>
                {index === 0 ? (
                  <img
                    src={expenseImage}
                    alt={`${project.title} screenshot`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : index === 1 ? (
                  <img
                    src={vertxImage}
                    alt={`${project.title} screenshot`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <span className="text-7xl group-hover:scale-110 transition-transform duration-300 opacity-40 group-hover:opacity-60">
                    {projectEmojis[index] || '🚀'}
                  </span>
                )}

                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-xl bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 hover:border-violet-500/50 hover:bg-slate-800/80 transition-all duration-300 flex items-center justify-center hover:scale-110"
                  >
                    <Github size={20} className="text-white" />
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 hover:from-blue-400 hover:to-violet-400 transition-all duration-300 flex items-center justify-center hover:scale-110 shadow-lg shadow-blue-500/20"
                  >
                    <ExternalLink size={20} className="text-white" />
                  </a>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-bold text-white group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-violet-400 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    {project.title}
                  </h3>
                  <ArrowUpRight size={20} className="text-slate-600 group-hover:text-violet-400 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0" />
                </div>

                <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:border-violet-500/30 text-xs font-medium text-slate-300 hover:text-violet-400 transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;