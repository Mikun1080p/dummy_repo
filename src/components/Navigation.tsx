import React from 'react';
import { Menu, X } from 'lucide-react';

interface NavigationProps {
  currentSection: string;
  setCurrentSection: (section: string) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
  isDarkMode: boolean;
}

const Navigation: React.FC<NavigationProps> = ({
  currentSection,
  setCurrentSection,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  isDarkMode
}) => {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (sectionId: string) => {
    setCurrentSection(sectionId);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b transition-all duration-300 ${
      isDarkMode 
        ? 'bg-gray-900/20 border-gray-700/20' 
        : 'bg-white/10 border-white/20'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div 
            className={`text-xl font-bold cursor-pointer hover:text-blue-600 transition-colors duration-300 ${
              isDarkMode ? 'text-white' : 'text-slate-800'
            }`}
            onClick={() => handleNavClick('home')}
          >
            ayomikun.codes
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 text-sm font-medium transition-all duration-300 ${
                  currentSection === item.id
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : `${isDarkMode ? 'text-gray-300' : 'text-slate-700'} hover:text-blue-600 hover:border-b-2 hover:border-blue-400`
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`hover:text-blue-600 p-2 ${isDarkMode ? 'text-gray-300' : 'text-slate-700'}`}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className={`md:hidden backdrop-blur-md border-t transition-all duration-300 ${
            isDarkMode 
              ? 'bg-gray-900/90 border-gray-700/20' 
              : 'bg-white/90 border-white/20'
          }`}>
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`block px-3 py-2 text-base font-medium w-full text-left transition-colors duration-300 ${
                    currentSection === item.id
                      ? `text-blue-600 ${isDarkMode ? 'bg-gray-800' : 'bg-blue-50'}`
                      : `${isDarkMode ? 'text-gray-300 hover:bg-gray-800' : 'text-slate-700 hover:bg-blue-50'} hover:text-blue-600`
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;