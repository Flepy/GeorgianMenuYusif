export default function Footer() {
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
    <footer className="bg-georgian-dark border-t border-georgian-cream/20" data-testid="footer">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4" data-testid="footer-logo">
              <div className="w-12 h-12 bg-georgian-brown rounded-full flex items-center justify-center">
                <i className="fas fa-utensils text-white text-lg"></i>
              </div>
              <div>
                <h3 className="font-playfair font-bold text-xl text-white">Georgian Point</h3>
                <p className="text-sm georgian-cream">Restaurant</p>
              </div>
            </div>
            <p className="georgian-cream/80 mb-4 max-w-md" data-testid="footer-description">
              Experience authentic Georgian cuisine in the heart of Baku. Traditional recipes, warm hospitality, and unforgettable flavors await you.
            </p>
            <div className="flex space-x-4" data-testid="social-links">
              <a href="#" className="georgian-cream hover:georgian-gold transition-colors" data-testid="link-facebook">
                <i className="fab fa-facebook text-xl"></i>
              </a>
              <a href="#" className="georgian-cream hover:georgian-gold transition-colors" data-testid="link-instagram">
                <i className="fab fa-instagram text-xl"></i>
              </a>
              <a href="#" className="georgian-cream hover:georgian-gold transition-colors" data-testid="link-tripadvisor">
                <i className="fab fa-tripadvisor text-xl"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('home')} 
                  className="georgian-cream/80 hover:georgian-gold transition-colors"
                  data-testid="footer-link-home"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('menu')} 
                  className="georgian-cream/80 hover:georgian-gold transition-colors"
                  data-testid="footer-link-menu"
                >
                  Menu
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('about')} 
                  className="georgian-cream/80 hover:georgian-gold transition-colors"
                  data-testid="footer-link-about"
                >
                  About
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('gallery')} 
                  className="georgian-cream/80 hover:georgian-gold transition-colors"
                  data-testid="footer-link-gallery"
                >
                  Gallery
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')} 
                  className="georgian-cream/80 hover:georgian-gold transition-colors"
                  data-testid="footer-link-contact"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Contact Info</h4>
            <ul className="space-y-2">
              <li className="georgian-cream/80" data-testid="footer-address">
                <i className="fas fa-map-marker-alt mr-2"></i>
                Baku, Azerbaijan
              </li>
              <li className="georgian-cream/80" data-testid="footer-hours">
                <i className="fas fa-clock mr-2"></i>
                11:00 AM - 11:00 PM
              </li>
              <li className="georgian-cream/80" data-testid="footer-service-charge">
                <i className="fas fa-percentage mr-2"></i>
                Service charge 10%
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-georgian-cream/20 mt-12 pt-8 text-center">
          <p className="georgian-cream/60" data-testid="footer-copyright">
            © 2024 Georgian Point Restaurant. All rights reserved. | Made with ❤️ for authentic Georgian cuisine
          </p>
        </div>
      </div>
    </footer>
  );
}
