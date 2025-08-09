import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { menuItems, menuCategories, MenuItem } from '@/data/menu';
import { useLanguage } from '@/hooks/useLanguage';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [filteredItems, setFilteredItems] = useState(menuItems);
  const { t } = useLanguage();

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    if (category === 'all') {
      setFilteredItems(menuItems);
    } else {
      setFilteredItems(menuItems.filter(item => item.category === category));
    }
  };

  const MenuItemCard = ({ item }: { item: MenuItem }) => (
    <div 
      className="bg-white rounded-xl shadow-lg overflow-hidden menu-item-hover"
      data-testid={`menu-item-${item.id}`}
    >
      <img 
        src={item.image}
        alt={t(item.nameKey)}
        className="w-full h-48 object-cover"
        data-testid={`menu-item-image-${item.id}`}
      />
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 
            className="font-playfair text-xl font-semibold georgian-dark"
            data-testid={`menu-item-name-${item.id}`}
          >
            {t(item.nameKey)}
          </h3>
          <span 
            className="georgian-brown font-bold text-lg"
            data-testid={`menu-item-price-${item.id}`}
          >
            ₼{item.price}
          </span>
        </div>
        <p 
          className="text-gray-600 text-sm mb-4"
          data-testid={`menu-item-description-${item.id}`}
        >
          {t(item.descriptionKey)}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center text-sm text-gray-500">
            {item.isPopular && (
              <>
                <i className="fas fa-fire mr-1 georgian-accent"></i>
                <span>{t('popular')}</span>
              </>
            )}
            {item.rating && (
              <>
                <i className="fas fa-star mr-1 text-yellow-500"></i>
                <span>{item.rating}</span>
              </>
            )}
            {item.tags && item.tags.map((tag, index) => (
              <span key={index} className="ml-2 capitalize">{tag}</span>
            ))}
          </div>
          <button 
            className="georgian-brown hover:georgian-dark transition-colors"
            data-testid={`button-add-item-${item.id}`}
          >
            <i className="fas fa-plus-circle text-xl"></i>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <section id="menu" className="py-20 bg-gray-50" data-testid="menu-section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-slide-up">
          <div className="inline-flex items-center bg-georgian-cream border border-georgian-gold/30 rounded-full px-6 py-2 mb-6">
            <i className="fas fa-utensils georgian-brown mr-2"></i>
            <span className="georgian-dark font-medium">{t('ourMenu')}</span>
          </div>
          
          <h2 className="font-playfair text-4xl md:text-5xl font-bold georgian-dark mb-4" data-testid="menu-title">
            {t('menuTitle')}
            <span className="georgian-brown">{t('menuTitleAccent')}</span>
          </h2>
          
          <p className="text-gray-600 text-lg max-w-2xl mx-auto" data-testid="menu-description">
            {t('menuDescription')}
          </p>
        </div>

        {/* Menu Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {menuCategories.map((category) => (
            <Button
              key={category.id}
              onClick={() => handleCategoryChange(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-georgian-brown text-white'
                  : 'bg-white text-georgian-dark border border-gray-200 hover:bg-georgian-cream'
              }`}
              data-testid={`button-category-${category.id}`}
            >
              {t(category.nameKey)}
            </Button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="menu-grid">
          {filteredItems.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center bg-georgian-cream/50 border border-georgian-gold/30 rounded-full px-8 py-4">
            <i className="fas fa-info-circle georgian-brown mr-3"></i>
            <span className="georgian-dark font-medium" data-testid="service-charge-info">
              {t('serviceChargeInfo')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
