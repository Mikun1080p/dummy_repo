import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

interface ProjectsSectionProps {
  isDarkMode: boolean;
}

const ProjectsSection: React.FC<ProjectsSectionProps> = ({ isDarkMode }) => {
  const projects = [
    {
      id: 1,
      title: 'MyPortfolio',
      description: 'Creative web portfolio designed with HTML, Tailwind CSS, and Three.js. It features modern, responsive layouts and sleek user interactions, using Three.js, interactive 3D elements for a cutting-edge presentation that stands out while showcasing my skills.',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['HTML', 'Tailwind CSS', 'React', 'Three.js', 'JavaScript'],
      liveLink: '#',
      githubLink: '#'
    },
    {
      id: 2,
      title: 'myTunes',
      description: 'myTunes is the best way to organize and enjoy the music, movies, and TV shows you already have — and shop for the ones you want.',
      image: 'https://images.pexels.com/photos/3784391/pexels-photo-3784391.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['HTML', 'CSS'],
      liveLink: '#',
      githubLink: '#'
    },
    {
      id: 3,
      title: 'Calculator',
      description: 'I created a basic calculator using HTML and CSS. It features a clean design and performs basic arithmetic operations like addition, subtraction, multiplication, and division.',
      image: 'https://images.pexels.com/photos/5453846/pexels-photo-5453846.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      liveLink: '#',
      githubLink: '#'
    },
    {
      id: 4,
      title: 'FoodSearch',
      description: 'Food blog and recipe platform that uses an API to help users find their favorite dishes and restaurants. Adding features like a foodie search suggestions, and interactive recipe sharing to ensure a better recipe sharing',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['HTML', 'Tailwind CSS', 'React'],
      liveLink: '#',
      githubLink: '#'
    },
    {
      id: 5,
      title: 'Pinterest',
      description: 'A Pinterest clone built with the MERN stack allows users to upload, organize, and explore images. Features include user authentication, pin creation with descriptions, board organization, and social media functionality.',
      image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB'],
      liveLink: '#',
      githubLink: '#'
    },
    {
      id: 6,
      title: 'ATM System',
      description: 'ATM built using the MERN stack allows users to deposit, withdraw, and transfer money through a mobile-friendly UI. It also supports balance checking, transaction history, secure authentication, and real-time processing.',
      image: 'https://images.pexels.com/photos/164474/pexels-photo-164474.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose'],
      liveLink: '#',
      githubLink: '#'
    },
    {
      id: 7,
      title: 'Library Management',
      description: 'A full-stack library management system built with JS, MERN stack features book user registration, book inventory, profile editing, and admin control system using Mongoose as a responsive and remotely accessible design.',
      image: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB'],
      liveLink: '#',
      githubLink: '#'
    },
    {
      id: 8,
      title: 'Spotify',
      description: 'Spotify Clone - MERN Stack Music Streaming App UI. This is a MERN stack-based Spotify clone featuring React streaming, user authentication, playlists, and a sleek UI. Built with MongoDB, Express, React, and Node.js for seamless music streaming.',
      image: 'https://images.pexels.com/photos/3784391/pexels-photo-3784391.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB'],
      liveLink: '#',
      githubLink: '#'
    },
    {
      id: 9,
      title: 'Tauba Tauba',
      description: 'Tauba Tauba is an engaging dance performance or entertainment project, likely inspired by popular culture.',
      image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      liveLink: '#',
      githubLink: '#'
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-5xl md:text-6xl font-bold mb-4 tracking-wide ${
            isDarkMode ? 'text-white' : 'text-slate-800'
          }`}>
            MY WORK
          </h2>
          <p className={`text-xl ${isDarkMode ? 'text-gray-300' : 'text-slate-700'}`}>my awesome work</p>
          <p className={`text-lg mt-2 ${isDarkMode ? 'text-gray-400' : 'text-slate-600'}`}>
            I really love to work and do all the awesome work and here
          </p>
          <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-slate-600'}`}>
            are some stuff and you hard work, you're in the right field!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group">
              <div className={`backdrop-blur-sm rounded-xl overflow-hidden shadow-lg border group-hover:scale-105 transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-gray-800/20 border-gray-700/30' 
                  : 'bg-white/20 border-white/30'
              }`}>
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className={`text-xl font-bold mb-2 ${
                    isDarkMode ? 'text-white' : 'text-slate-800'
                  }`}>{project.title}</h3>
                  <p className={`text-sm mb-4 line-clamp-3 ${
                    isDarkMode ? 'text-gray-300' : 'text-slate-700'
                  }`}>{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span 
                        key={tech}
                        className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <a 
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-green-600 hover:to-emerald-700 transition-all duration-300"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                    <a 
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-slate-700 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors duration-300"
                    >
                      <Github size={16} />
                      Code
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsSection;