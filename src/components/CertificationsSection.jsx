import React from 'react';
import { Award } from 'lucide-react';
import { resumeData } from '../data/index.js';
import acciojobLogo from '../assets/acciojob.svg';
import springLogo from '../assets/Spring_Boot_files/microservices.svg';

const CertificationsSection = () => {
  const { certifications, profile } = resumeData;

  const certIcons = ['☁️', '☕', '⎈', '🌱'];

  return (
    <section className="mb-16">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-10">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-violet-500 blur-xl opacity-50"></div>
          <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 shadow-lg flex items-center justify-center">
            <Award size={24} className="text-white" />
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Certifications</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 via-violet-500 to-purple-500 rounded-full mt-2"></div>
        </div>
      </div>

      {/* Certifications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {certifications.map((cert, index) => (
          <div key={index} className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-500/0 to-purple-500/0 group-hover:from-violet-500/10 group-hover:to-purple-500/10 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 hover:border-violet-500/30 p-5 rounded-xl backdrop-blur-xl">
              <div className="flex items-start space-x-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500/20 to-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                {index === 0 ? (
                  <img src={springLogo} alt="Spring" className="w-6 h-6 object-contain" />
                ) : index === 2 ? (
                  <img src={acciojobLogo} alt="AccioJob" className="w-6 h-6 object-contain" />
                ) : (
                  <span className="text-lg">{certIcons[index] || '🏆'}</span>
                )}
              </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-white text-sm leading-snug mb-1">{cert.title}</h4>
                  <p className="text-xs text-slate-400">{cert.issuer}</p>
                  <p className="text-xs text-slate-300 mt-2">{cert.description}</p>
                </div>
              </div>
              <div className="bg-violet-500/10 border border-violet-500/20 px-2 py-1 rounded-md w-fit">
                <span className="text-xs text-violet-400 font-medium">{cert.year}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CertificationsSection;