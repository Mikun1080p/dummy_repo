import React from 'react';
import { Download, ChevronDown } from 'lucide-react';

interface HomeSectionProps {
  setCurrentSection: (section: string) => void;
  isDarkMode: boolean;
}

const HomeSection: React.FC<HomeSectionProps> = ({ setCurrentSection, isDarkMode }) => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="min-h-screen flex items-center justify-center relative">
        <div className="text-center z-10">
          <div className="mb-8">
            <h1 className={`text-6xl md:text-8xl font-bold mb-4 tracking-wider ${
              isDarkMode ? 'text-white' : 'text-slate-800'
            }`}>
              HEY, I'M{' '}
              <span className="ayomikun-glow inline-block cursor-default">
                AYOMIKUN
              </span>
            </h1>
            <div className="w-full h-1 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"></div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className={isDarkMode ? 'text-gray-400' : 'text-slate-600'} size={32} />
        </div>
      </div>

      {/* About Section */}
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-5xl md:text-6xl font-bold mb-8 tracking-wide ${
              isDarkMode ? 'text-white' : 'text-slate-800'
            }`}>
              WHO AM I
            </h2>
          </div>

          <div className={`backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl border transition-all duration-300 ${
            isDarkMode 
              ? 'bg-gray-800/20 border-gray-700/30' 
              : 'bg-white/20 border-white/30'
          }`}>
            <p className={`text-lg md:text-xl leading-relaxed mb-8 text-center ${
              isDarkMode ? 'text-gray-300' : 'text-slate-700'
            }`}>
              Hello, I'm Ayomikun, a web designer, React front-end developer, and content creator. I specialize in creating stunning landing pages, websites, and dynamic front-end applications for businesses worldwide. If you're looking for a modern and impactful website, feel free to email me. If we are a good fit, I'll provide a time and cost estimate for your project.
            </p>

            <div className="flex justify-center mb-12">
              <button className={`px-6 py-3 rounded-lg font-medium transition-colors duration-300 shadow-md flex items-center gap-2 ${
                isDarkMode 
                  ? 'bg-gray-700 text-white hover:bg-gray-600' 
                  : 'bg-white text-slate-800 hover:bg-gray-100'
              }`}>
                <Download size={20} />
                Resume
              </button>
            </div>

            <div className="text-center mb-12">
              <h3 className={`text-4xl md:text-5xl font-bold mb-8 tracking-wide ${
                isDarkMode ? 'text-white' : 'text-slate-800'
              }`}>
                WHAT I DO
              </h3>
              
              <div className="mb-8">
                <h4 className={`text-2xl font-semibold mb-4 ${
                  isDarkMode ? 'text-white' : 'text-slate-800'
                }`}>Web Design</h4>
                <p className={`mb-6 ${
                  isDarkMode ? 'text-gray-300' : 'text-slate-700'
                }`}>
                  I design beautiful and powerful websites for modern businesses. Any business today needs a website that wins customers' trust and helps you do your business well. I make sure your website is up to that standard.
                </p>
                <div className="inline-block bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-lg text-sm font-medium">
                  Figma
                </div>
              </div>

              <div className="mb-12">
                <h4 className={`text-2xl font-semibold mb-4 ${
                  isDarkMode ? 'text-white' : 'text-slate-800'
                }`}>Full-Stack Development</h4>
                <p className={`mb-6 ${
                  isDarkMode ? 'text-gray-300' : 'text-slate-700'
                }`}>
                  I am a skilled Full Stack Developer with expertise in both frontend and backend technologies. Proficient in the MERN stack (MongoDB, Express, React, Node.js), I specialize in building scalable, responsive web applications. I have experience with RESTful APIs, user authentication, and third-party integrations. Passionate about creating efficient and user-friendly digital experiences.
                </p>
                
                <div className="flex flex-wrap justify-center gap-3 mb-8">
                  {['HTML', 'CSS', 'Tailwind CSS', 'JavaScript', 'React', 'GSAP', 'Node.js', 'Express.js', 'MongoDB', 'Git', 'DSA'].map((tech) => (
                    <span key={tech} className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex justify-center">
                <button className={`px-6 py-3 rounded-lg font-medium transition-colors duration-300 shadow-md flex items-center gap-2 ${
                  isDarkMode 
                    ? 'bg-gray-700 text-white hover:bg-gray-600' 
                    : 'bg-white text-slate-800 hover:bg-gray-100'
                }`}>
                  <Download size={20} />
                  Resume
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeSection;