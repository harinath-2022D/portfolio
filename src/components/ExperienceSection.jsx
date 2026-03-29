import React from 'react';
import { Briefcase, Calendar, ArrowUpRight } from 'lucide-react';
import { resumeData } from '../data/index.js';

const ExperienceSection = () => {
  const { experience } = resumeData;

  return (
    <section className="mb-16">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-10">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-violet-500 blur-xl opacity-50"></div>
          <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 shadow-lg flex items-center justify-center">
            <Briefcase size={24} className="text-white" />
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Experience</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 via-violet-500 to-purple-500 rounded-full mt-2"></div>
        </div>
      </div>

      {/* Timeline */}
      <div className="relative">
        {experience.map((exp, index) => (
          <div key={index} className="relative pl-10 pb-12">
            {/* Timeline Line */}
            {index < experience.length - 1 && (
              <div className="absolute left-[15px] top-14 w-px h-full bg-gradient-to-b from-violet-500/50 via-slate-700/30 to-transparent"></div>
            )}

            {/* Timeline Node */}
            <div className="absolute left-0 top-4 z-10">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-violet-500 blur-md opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 border-4 border-slate-900 hover:scale-110 transition-transform duration-300 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-white"></div>
              </div>
            </div>

            {/* Experience Card */}
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/0 via-violet-500/0 to-purple-500/0 group-hover:from-blue-500/10 group-hover:via-violet-500/10 group-hover:to-purple-500/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 hover:border-violet-500/30 p-6 rounded-2xl hover:scale-[1.01] transition-all duration-300 backdrop-blur-xl">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-violet-400 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300 mb-1">
                      {exp.title}
                    </h3>
                    <p className="text-base text-violet-400 font-medium">{exp.company}</p>
                  </div>
                  <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
                    <Calendar size={14} className="text-slate-400" />
                    <span className="text-xs text-slate-300 font-medium">{exp.period}</span>
                  </div>
                </div>

                <ul className="space-y-2.5">
                  {exp.description.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start space-x-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 mt-2 group-hover:scale-125 transition-transform duration-300"></div>
                      <span className="text-sm text-slate-300 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <ArrowUpRight size={20} className="absolute top-6 right-6 text-slate-600 group-hover:text-violet-400 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;