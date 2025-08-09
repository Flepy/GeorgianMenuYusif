import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/hooks/useLanguage';
import LanguageSwitcher from '@/components/language-switcher';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
    setIsOpen(false);
  };

  return (
    <header 
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-md shadow-lg'
      }`}
      data-testid="navigation-header"
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3" data-testid="logo">
            <div className="w-12 h-12 bg-georgian-brown rounded-full flex items-center justify-center">
              <i className="fas fa-utensils text-white text-lg"></i>
            </div>
            <div>
              <h1 className="font-playfair font-bold text-xl georgian-dark">Georgian Point</h1>
              <p className="text-sm text-gray-600">Restaurant</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('home')} 
              className="georgian-dark hover:georgian-brown transition-colors duration-300 font-medium"
              data-testid="nav-home"
            >
              {t('home')}
            </button>
            <button 
              onClick={() => scrollToSection('menu')} 
              className="georgian-dark hover:georgian-brown transition-colors duration-300 font-medium"
              data-testid="nav-menu"
            >
              {t('menu')}
            </button>
            <button 
              onClick={() => scrollToSection('about')} 
              className="georgian-dark hover:georgian-brown transition-colors duration-300 font-medium"
              data-testid="nav-about"
            >
              {t('about')}
            </button>
            <button 
              onClick={() => scrollToSection('gallery')} 
              className="georgian-dark hover:georgian-brown transition-colors duration-300 font-medium"
              data-testid="nav-gallery"
            >
              {t('gallery')}
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="georgian-dark hover:georgian-brown transition-colors duration-300 font-medium"
              data-testid="nav-contact"
            >
              {t('contact')}
            </button>
            <LanguageSwitcher />
            <Button 
              className="bg-georgian-brown text-white hover:bg-georgian-orange transition-all duration-300"
              data-testid="button-reserve"
            >
              {t('reserveTable')}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="georgian-dark hover:georgian-brown p-2"
              data-testid="button-mobile-menu"
            >
              <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4" data-testid="mobile-menu">
            <div className="flex flex-col space-y-3">
              <button 
                onClick={() => scrollToSection('home')} 
                className="georgian-dark hover:georgian-brown py-2 transition-colors duration-300 text-left"
                data-testid="mobile-nav-home"
              >
                {t('home')}
              </button>
              <button 
                onClick={() => scrollToSection('menu')} 
                className="georgian-dark hover:georgian-brown py-2 transition-colors duration-300 text-left"
                data-testid="mobile-nav-menu"
              >
                {t('menu')}
              </button>
              <button 
                onClick={() => scrollToSection('about')} 
                className="georgian-dark hover:georgian-brown py-2 transition-colors duration-300 text-left"
                data-testid="mobile-nav-about"
              >
                {t('about')}
              </button>
              <button 
                onClick={() => scrollToSection('gallery')} 
                className="georgian-dark hover:georgian-brown py-2 transition-colors duration-300 text-left"
                data-testid="mobile-nav-gallery"
              >
                {t('gallery')}
              </button>
              <button 
                onClick={() => scrollToSection('contact')} 
                className="georgian-dark hover:georgian-brown py-2 transition-colors duration-300 text-left"
                data-testid="mobile-nav-contact"
              >
                {t('contact')}
              </button>
              <div className="flex justify-between items-center pt-2">
                <LanguageSwitcher />
                <Button 
                  className="bg-georgian-brown text-white hover:bg-georgian-orange transition-all duration-300"
                  data-testid="mobile-button-reserve"
                >
                  {t('reserveTable')}
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
