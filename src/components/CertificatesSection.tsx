import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';

interface CertificatesSectionProps {
  isDarkMode: boolean;
}

const CertificatesSection: React.FC<CertificatesSectionProps> = ({ isDarkMode }) => {

  const certificates = [
    {
      id: 1,
      title: 'Certificate of Accomplishment',
      issuer: 'Web Development Bootcamp',
      description: 'Advanced React and Node.js Development',
      credentialUrl: 'https://example.com/certificate1'
    },
    {
      id: 2,
      title: 'Certificate of Accomplishment',
      issuer: 'JavaScript Mastery',
      description: 'Full Stack JavaScript Development',
      credentialUrl: 'https://example.com/certificate2'
    },
    {
      id: 3,
      title: 'Certificate of Accomplishment',
      issuer: 'React Advanced Concepts',
      description: 'Advanced React Patterns and Performance',
      credentialUrl: 'https://example.com/certificate3'
    },
    {
      id: 4,
      title: 'Certificate of Accomplishment',
      issuer: 'MongoDB University',
      description: 'Database Design and Management',
      credentialUrl: 'https://example.com/certificate4'
    },
    {
      id: 5,
      title: 'Summer Workshop Certificate',
      issuer: 'Tech Innovation Lab',
      description: 'Modern Web Technologies Workshop',
      credentialUrl: 'https://example.com/certificate5'
    },
    {
      id: 6,
      title: 'Certificate of Excellence',
      issuer: 'Frontend Masters',
      description: 'Advanced CSS and Design Systems',
      credentialUrl: 'https://example.com/certificate6'
    },
    {
      id: 7,
      title: 'Certificate of Completion',
      issuer: 'AWS Training',
      description: 'Cloud Computing Fundamentals',
      credentialUrl: 'https://example.com/certificate7'
    },
    {
      id: 8,
      title: 'Certificate of Internship',
      issuer: 'Tech Solutions Inc',
      description: 'Full Stack Development Internship',
      credentialUrl: 'https://example.com/certificate8'
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-5xl md:text-6xl font-bold mb-4 tracking-wide ${
            isDarkMode ? 'text-white' : 'text-slate-800'
          }`}>
            🏆 CERTIFICATES 🏆
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {certificates.map((cert) => (
            <div key={cert.id} className="group">
              <div className={`backdrop-blur-sm rounded-xl overflow-hidden shadow-lg border group-hover:scale-105 transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-gray-800/20 border-gray-700/30' 
                  : 'bg-white/20 border-white/30'
              }`}>
                <div className={`aspect-[4/3] rounded-lg m-4 p-6 shadow-md ${
                  isDarkMode ? 'bg-gray-700' : 'bg-white'
                }`}>
                  <div className="text-center">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto mb-4"></div>
                    <h3 className={`font-bold text-sm mb-2 ${
                      isDarkMode ? 'text-white' : 'text-slate-800'
                    }`}>{cert.title}</h3>
                    <p className={`text-xs mb-4 ${
                      isDarkMode ? 'text-gray-300' : 'text-slate-600'
                    }`}>{cert.description}</p>
                    <div className={`text-xs ${
                      isDarkMode ? 'text-gray-400' : 'text-slate-500'
                    }`}>{cert.issuer}</div>
                  </div>
                </div>
                <div className="p-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-center">
                  <a 
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white font-medium text-sm flex items-center justify-center gap-2 hover:underline"
                  >
                    <ExternalLink size={16} />
                    Show Credentials
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CertificatesSection;