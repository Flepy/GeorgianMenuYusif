import { Button } from '@/components/ui/button';
import { useLanguage } from '@/hooks/useLanguage';

export default function Hero() {
  const { t } = useLanguage();
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-testid="hero-section"
    >
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(47, 27, 20, 0.6), rgba(47, 27, 20, 0.4)), url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&h=1380')`
        }}
      ></div>
      
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto animate-fade-in">
        <div className="mb-6">
          <div className="inline-flex items-center bg-georgian-gold/20 backdrop-blur-sm border border-georgian-gold/30 rounded-full px-6 py-2 mb-6">
            <i className="fas fa-star georgian-gold mr-2"></i>
            <span className="georgian-cream font-medium">{t('authenticGeorgianCuisine')}</span>
          </div>
        </div>
        
        <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-6 leading-tight" data-testid="hero-title">
          {t('heroTitle')}
          <span className="block text-3xl md:text-4xl font-medium georgian-cream mt-2">{t('heroSubtitle')}</span>
        </h1>
        
        <p 
          className="text-xl md:text-2xl georgian-cream mb-8 max-w-2xl mx-auto leading-relaxed"
          data-testid="hero-description"
        >
          {t('heroDescription')}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            onClick={() => scrollToSection('menu')}
            className="bg-georgian-brown hover:bg-georgian-orange text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            data-testid="button-view-menu"
          >
            <i className="fas fa-utensils mr-2"></i>
            {t('viewMenu')}
          </Button>
          <Button 
            onClick={() => scrollToSection('contact')}
            variant="outline"
            className="border-2 border-white text-white hover:bg-white hover:text-georgian-dark px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300"
            data-testid="button-find-us"
          >
            <i className="fas fa-map-marker-alt mr-2"></i>
            {t('findUs')}
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float">
        <button 
          onClick={() => scrollToSection('about')} 
          className="text-white/70 hover:text-white transition-colors"
          data-testid="button-scroll-down"
        >
          <i className="fas fa-chevron-down text-2xl"></i>
        </button>
      </div>
    </section>
  );
}
