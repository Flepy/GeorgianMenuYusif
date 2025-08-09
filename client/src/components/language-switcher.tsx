import { Button } from '@/components/ui/button';
import { useLanguage } from '@/hooks/useLanguage';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center space-x-2" data-testid="language-switcher">
      <Button
        onClick={() => setLanguage('ru')}
        className={`px-3 py-1 text-sm rounded-md transition-all duration-300 ${
          language === 'ru'
            ? 'bg-georgian-brown text-white'
            : 'bg-transparent text-georgian-dark hover:bg-georgian-cream border border-georgian-brown/20'
        }`}
        data-testid="button-lang-ru"
      >
        РУ
      </Button>
      <Button
        onClick={() => setLanguage('en')}
        className={`px-3 py-1 text-sm rounded-md transition-all duration-300 ${
          language === 'en'
            ? 'bg-georgian-brown text-white'
            : 'bg-transparent text-georgian-dark hover:bg-georgian-cream border border-georgian-brown/20'
        }`}
        data-testid="button-lang-en"
      >
        EN
      </Button>
    </div>
  );
}