import React from 'react';
import { Sparkles, Code, Database, Users, Server, Monitor, Settings } from 'lucide-react';
import { resumeData } from '../data/index.js';

const AboutSection = () => {
  const { profile, expertise } = resumeData;

  const iconMap = {
    Code: Code,
    Database: Database,
    Users: Users,
    Server: Server,
    Monitor: Monitor,
    Settings: Settings
  };

  const features = expertise.map(exp => ({
    icon: iconMap[exp.icon] || Code,
    title: exp.title,
    description: exp.description,
    gradient: 'from-blue-500/20 to-violet-500/20',
    iconColor: 'text-blue-400'
  }));

  return (
    <section className="mb-16">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-10">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-violet-500 blur-xl opacity-50"></div>
          <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 shadow-lg flex items-center justify-center">
            <Sparkles size={24} className="text-white" />
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">About</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 via-violet-500 to-purple-500 rounded-full mt-2"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Intro Card */}
        <div className="lg:col-span-2 relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 via-violet-500/20 to-purple-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 hover:border-violet-500/30 p-8 rounded-2xl backdrop-blur-xl">
            <p className="text-slate-300 leading-relaxed text-lg">
              {profile.summary}
            </p>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="space-y-4">
          {features.map((feature, index) => (
            <div key={index} className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/0 via-violet-500/0 to-purple-500/0 group-hover:from-blue-500/20 group-hover:via-violet-500/20 group-hover:to-purple-500/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative bg-slate-800/50 border border-slate-700/50 hover:border-blue-500/30 p-5 rounded-xl backdrop-blur-xl">
                <div className="flex items-start space-x-4">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon size={20} className={feature.iconColor} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-white text-sm mb-2">{feature.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;