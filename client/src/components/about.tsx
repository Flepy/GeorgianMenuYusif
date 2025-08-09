import { useLanguage } from '@/hooks/useLanguage';

export default function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="py-20 bg-white" data-testid="about-section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <div className="inline-flex items-center bg-georgian-cream border border-georgian-gold/30 rounded-full px-6 py-2 mb-6">
              <i className="fas fa-heart georgian-brown mr-2"></i>
              <span className="georgian-dark font-medium">{t('ourStory')}</span>
            </div>
            
            <h2 className="font-playfair text-4xl md:text-5xl font-bold georgian-dark mb-6" data-testid="about-title">
              {t('aboutTitle')}
              <span className="georgian-brown">{t('aboutTitleAccent')}</span>
            </h2>
            
            <p className="text-gray-600 text-lg mb-6 leading-relaxed" data-testid="about-description-1">
              {t('aboutDescription1')}
            </p>
            
            <p className="text-gray-600 text-lg mb-8 leading-relaxed" data-testid="about-description-2">
              {t('aboutDescription2')}
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="text-center" data-testid="feature-recipes">
                <div className="bg-georgian-cream rounded-lg p-4 mb-3">
                  <i className="fas fa-clock text-2xl georgian-brown"></i>
                </div>
                <h3 className="font-semibold georgian-dark">{t('traditionalRecipes')}</h3>
                <p className="text-sm text-gray-600">{t('passedDownGenerations')}</p>
              </div>
              <div className="text-center" data-testid="feature-ingredients">
                <div className="bg-georgian-cream rounded-lg p-4 mb-3">
                  <i className="fas fa-leaf text-2xl georgian-brown"></i>
                </div>
                <h3 className="font-semibold georgian-dark">{t('freshIngredients')}</h3>
                <p className="text-sm text-gray-600">{t('sourcedLocally')}</p>
              </div>
            </div>

            <div className="bg-georgian-cream/50 border-l-4 border-georgian-brown p-6 rounded-r-lg" data-testid="service-info">
              <p className="georgian-dark italic text-lg">
                "{t('serviceChargeNote')}"
              </p>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Georgian restaurant interior" 
              className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              data-testid="about-image"
            />
            
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-6 shadow-xl" data-testid="rating-card">
              <div className="flex items-center space-x-4">
                <div className="bg-georgian-brown rounded-full p-3">
                  <i className="fas fa-star text-white"></i>
                </div>
                <div>
                  <p className="font-semibold georgian-dark">{t('excellentRating')}</p>
                  <p className="text-sm text-gray-600">{t('customerReviews')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
