import React, { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import Navigation from './components/Navigation';
import HomeSection from './components/HomeSection';
import CertificatesSection from './components/CertificatesSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';

function App() {
  const [currentSection, setCurrentSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'home':
        return <HomeSection setCurrentSection={setCurrentSection} isDarkMode={isDarkMode} />;
      case 'certificates':
        return <CertificatesSection isDarkMode={isDarkMode} />;
      case 'projects':
        return <ProjectsSection isDarkMode={isDarkMode} />;
      case 'contact':
        return <ContactSection isDarkMode={isDarkMode} />;
      default:
        return <HomeSection setCurrentSection={setCurrentSection} isDarkMode={isDarkMode} />;
    }
  };

  return (
    <div className={`min-h-screen transition-all duration-500 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
        : 'bg-gradient-to-br from-blue-50 via-white to-blue-100'
    }`}>
      <Navigation 
        currentSection={currentSection}
        setCurrentSection={setCurrentSection}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        isDarkMode={isDarkMode}
      />
      
      {/* Theme Toggle Button */}
      <button
        onClick={() => setIsDarkMode(!isDarkMode)}
        className={`fixed top-20 right-4 z-40 p-3 rounded-full shadow-lg transition-all duration-300 ${
          isDarkMode 
            ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600' 
            : 'bg-white text-gray-700 hover:bg-gray-100'
        }`}
      >
        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      <main className="transition-all duration-500 ease-in-out">
        {renderCurrentSection()}
      </main>
    </div>
  );
}

export default App;