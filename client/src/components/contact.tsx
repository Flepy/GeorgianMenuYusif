import { Button } from '@/components/ui/button';
import { useLanguage } from '@/hooks/useLanguage';

export default function Contact() {
  const { t } = useLanguage();
  return (
    <section id="contact" className="py-20 bg-georgian-dark text-white" data-testid="contact-section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <div className="inline-flex items-center bg-georgian-brown/20 border border-georgian-gold/30 rounded-full px-6 py-2 mb-6">
              <i className="fas fa-map-marker-alt georgian-gold mr-2"></i>
              <span className="georgian-cream font-medium">{t('visitUs')}</span>
            </div>
            
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6" data-testid="contact-title">
              {t('contactTitle')}
              <span className="georgian-gold">{t('contactTitleAccent')}</span>
            </h2>
            
            <p className="georgian-cream text-lg mb-8 leading-relaxed" data-testid="contact-description">
              {t('contactDescription')}
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4" data-testid="contact-address">
                <div className="bg-georgian-brown rounded-lg p-3">
                  <i className="fas fa-map-marker-alt text-lg"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{t('address')}</h3>
                  <p className="georgian-cream">Baku, Azerbaijan</p>
                  <p className="text-sm text-gray-400">{t('cityCenter')}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4" data-testid="contact-hours">
                <div className="bg-georgian-brown rounded-lg p-3">
                  <i className="fas fa-clock text-lg"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{t('openingHours')}</h3>
                  <p className="georgian-cream">{t('mondayToSunday')}</p>
                  <p className="text-sm text-gray-400">{t('hours')}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4" data-testid="contact-phone">
                <div className="bg-georgian-brown rounded-lg p-3">
                  <i className="fas fa-phone text-lg"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{t('reservations')}</h3>
                  <p className="georgian-cream">+994 XX XXX XX XX</p>
                  <p className="text-sm text-gray-400">{t('callForBooking')}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4" data-testid="contact-service">
                <div className="bg-georgian-brown rounded-lg p-3">
                  <i className="fas fa-info-circle text-lg"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{t('serviceInformation')}</h3>
                  <p className="georgian-cream">{t('serviceCharge')}</p>
                  <p className="text-sm text-gray-400">{t('addedToOrders')}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                className="bg-georgian-gold hover:bg-georgian-gold/90 text-georgian-dark px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
                data-testid="button-make-reservation"
              >
                <i className="fas fa-calendar-alt mr-2"></i>
                {t('makeReservation')}
              </Button>
              <Button 
                variant="outline"
                className="border-2 border-georgian-cream text-georgian-cream hover:bg-georgian-cream hover:text-georgian-dark px-8 py-4 rounded-full font-semibold transition-all duration-300"
                data-testid="button-get-directions"
              >
                <i className="fas fa-directions mr-2"></i>
                {t('getDirections')}
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="bg-georgian-cream/10 rounded-2xl p-12 text-center border border-georgian-cream/20" data-testid="map-placeholder">
              <i className="fas fa-map text-6xl georgian-gold mb-4"></i>
              <h3 className="font-playfair text-2xl font-semibold mb-3">{t('interactiveMap')}</h3>
              <p className="georgian-cream/80 mb-6">
                {t('mapDescription')}
              </p>
              <Button 
                className="bg-georgian-brown hover:bg-georgian-orange text-white px-6 py-3 rounded-full font-medium transition-all duration-300"
                data-testid="button-open-maps"
              >
                <i className="fas fa-external-link-alt mr-2"></i>
                {t('openInMaps')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
