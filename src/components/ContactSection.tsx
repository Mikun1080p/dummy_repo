import React, { useState } from 'react';
import { Github, Instagram, Mail, Send } from 'lucide-react';

interface ContactSectionProps {
  isDarkMode: boolean;
}

const ContactSection: React.FC<ContactSectionProps> = ({ isDarkMode }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 flex items-center">
      <div className="max-w-4xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className={`text-5xl md:text-6xl font-bold mb-8 tracking-wide ${
            isDarkMode ? 'text-white' : 'text-slate-800'
          }`}>
            CONTACT
          </h2>
          <p className={`text-xl mb-2 ${isDarkMode ? 'text-gray-300' : 'text-slate-700'}`}>let's have a chat!</p>
          <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-slate-600'}`}>I'm currently open for new opportunities.</p>
        </div>

        <div className={`backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl border transition-all duration-300 ${
          isDarkMode 
            ? 'bg-gray-800/20 border-gray-700/30' 
            : 'bg-white/20 border-white/30'
        }`}>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label htmlFor="fullName" className={`block text-sm font-medium mb-2 uppercase tracking-wider ${
                isDarkMode ? 'text-white' : 'text-slate-800'
              }`}>
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                required
                className={`w-full px-0 py-3 bg-transparent border-0 border-b-2 focus:border-blue-500 focus:outline-none text-lg transition-colors duration-300 ${
                  isDarkMode 
                    ? 'border-gray-600 text-white placeholder-gray-400' 
                    : 'border-slate-400 text-slate-800 placeholder-slate-500'
                }`}
              />
            </div>

            <div>
              <label htmlFor="email" className={`block text-sm font-medium mb-2 uppercase tracking-wider ${
                isDarkMode ? 'text-white' : 'text-slate-800'
              }`}>
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className={`w-full px-0 py-3 bg-transparent border-0 border-b-2 focus:border-blue-500 focus:outline-none text-lg transition-colors duration-300 ${
                  isDarkMode 
                    ? 'border-gray-600 text-white placeholder-gray-400' 
                    : 'border-slate-400 text-slate-800 placeholder-slate-500'
                }`}
              />
            </div>

            <div>
              <label htmlFor="message" className={`block text-sm font-medium mb-2 uppercase tracking-wider ${
                isDarkMode ? 'text-white' : 'text-slate-800'
              }`}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                value={formData.message}
                onChange={handleInputChange}
                required
                className={`w-full px-0 py-3 bg-transparent border-0 border-b-2 focus:border-blue-500 focus:outline-none text-lg resize-none transition-colors duration-300 ${
                  isDarkMode 
                    ? 'border-gray-600 text-white placeholder-gray-400' 
                    : 'border-slate-400 text-slate-800 placeholder-slate-500'
                }`}
              />
            </div>

            <div className="text-center">
              <button
                type="submit"
                className={`px-8 py-3 rounded-lg font-medium transition-colors duration-300 shadow-md flex items-center gap-2 mx-auto ${
                  isDarkMode 
                    ? 'bg-gray-700 text-white hover:bg-gray-600' 
                    : 'bg-white text-slate-800 hover:bg-gray-100'
                }`}
              >
                <Send size={20} />
                Send
              </button>
            </div>
          </form>

          <div className="mt-16 text-center">
            <div className="flex justify-center space-x-8 mb-8">
              <a 
                href="https://github.com/Mikun1080p" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-700 hover:text-blue-600 transition-colors duration-300"
                aria-label="GitHub"
              >
                <Github size={32} />
              </a>
              <a 
                href="https://www.instagram.com/accounts/onetap/?next=%2F&hl=en" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-700 hover:text-pink-600 transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram size={32} />
              </a>
              <a 
                href="mailto:your-email@example.com" 
                className="text-slate-700 hover:text-blue-600 transition-colors duration-300"
                aria-label="Email"
              >
                <Mail size={32} />
              </a>
            </div>

            <p className={`text-sm mb-2 ${isDarkMode ? 'text-gray-400' : 'text-slate-600'}`}>want to send a message from here?</p>
            <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-slate-600'}`}>© 2025 ayomikun.codes Full-Stack Developer</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;