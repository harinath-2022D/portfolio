import React from 'react';
import { GraduationCap, Star } from 'lucide-react';
import { resumeData } from '../data/index.js';

const EducationSection = () => {
  const { education } = resumeData;

  return (
    <section className="mb-16">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-10">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-violet-500 blur-xl opacity-50"></div>
          <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 shadow-lg flex items-center justify-center">
            <GraduationCap size={24} className="text-white" />
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Education</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 via-violet-500 to-purple-500 rounded-full mt-2"></div>
        </div>
      </div>

      {/* Education Cards */}
      <div className="space-y-4">
        {education.map((edu, index) => (
          <div key={index} className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/0 via-violet-500/0 to-purple-500/0 group-hover:from-blue-500/10 group-hover:via-violet-500/10 group-hover:to-purple-500/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 hover:border-violet-500/30 p-6 rounded-2xl backdrop-blur-xl">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="text-lg font-bold text-white group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-violet-400 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300 mb-1">
                    {edu.degree}
                  </h4>
                  <p className="text-base text-violet-400 font-medium">{edu.institution}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-slate-400">{edu.period}</span>
                  <div className="flex items-center space-x-1 px-2 py-1 rounded-md bg-yellow-500/10 border border-yellow-500/20">
                    <Star size={12} className="text-yellow-500 fill-yellow-500" />
                    <span className="text-xs text-yellow-400 font-medium">{edu.gpa} GPA</span>
                  </div>
                </div>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">{edu.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EducationSection;