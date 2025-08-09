import { useLanguage } from '@/hooks/useLanguage';

export default function Gallery() {
  const { t } = useLanguage();
  const galleryImages = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
      alt: 'Restaurant dining atmosphere',
      title: 'Dining Experience'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
      alt: 'Georgian food spread',
      title: 'Traditional Dishes'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
      alt: 'Restaurant interior design',
      title: 'Interior Design'
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
      alt: 'Chef preparing food',
      title: 'Our Chefs'
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
      alt: 'Wine selection',
      title: 'Wine Collection'
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
      alt: 'Restaurant seating area',
      title: 'Cozy Seating'
    }
  ];

  return (
    <section id="gallery" className="py-20 bg-white" data-testid="gallery-section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-slide-up">
          <div className="inline-flex items-center bg-georgian-cream border border-georgian-gold/30 rounded-full px-6 py-2 mb-6">
            <i className="fas fa-camera georgian-brown mr-2"></i>
            <span className="georgian-dark font-medium">{t('gallery')}</span>
          </div>
          
          <h2 className="font-playfair text-4xl md:text-5xl font-bold georgian-dark mb-4" data-testid="gallery-title">
            {t('galleryTitle')}
            <span className="georgian-brown">{t('galleryTitleAccent')}</span>
          </h2>
          
          <p className="text-gray-600 text-lg max-w-2xl mx-auto" data-testid="gallery-description">
            {t('galleryDescription')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image) => (
            <div 
              key={image.id}
              className="group relative overflow-hidden rounded-xl shadow-lg"
              data-testid={`gallery-item-${image.id}`}
            >
              <img 
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                data-testid={`gallery-image-${image.id}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-georgian-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-semibold" data-testid={`gallery-title-${image.id}`}>
                    {image.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
