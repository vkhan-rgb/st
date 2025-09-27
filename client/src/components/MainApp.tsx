import { useState } from 'react';
import { Button } from '@/components/ui/button';
import Header from './Header';
import HeroSection from './HeroSection';
import PaymentForm from './PaymentForm';
import ReviewsSection from './ReviewsSection';
import AuthModal from './AuthModal';

type Language = 'ru' | 'en' | 'uz';
type ActiveSection = 'hero' | 'payment' | 'reviews';

export default function MainApp() {
  const [language, setLanguage] = useState<Language>('ru');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'register'>('login');
  const [activeSection, setActiveSection] = useState<ActiveSection>('hero');

  const translations = {
    ru: {
      hero: 'Главная',
      payment: 'Пополнение',
      reviews: 'Отзывы',
      dashboard: 'Панель',
      logout: 'Выйти'
    },
    en: {
      hero: 'Home',
      payment: 'Top-up',
      reviews: 'Reviews',
      dashboard: 'Dashboard',
      logout: 'Logout'
    },
    uz: {
      hero: 'Bosh sahifa',
      payment: 'Toʻldirish',
      reviews: 'Sharhlar',
      dashboard: 'Panel',
      logout: 'Chiqish'
    }
  };

  const t = translations[language];

  const handleLogin = () => {
    setAuthModalTab('login');
    setIsAuthModalOpen(true);
  };

  const handleRegister = () => {
    setAuthModalTab('register');
    setIsAuthModalOpen(true);
  };

  const handleGetStarted = () => {
    if (isAuthenticated) {
      setActiveSection('payment');
    } else {
      setAuthModalTab('register');
      setIsAuthModalOpen(true);
    }
  };

  const handleLearnMore = () => {
    setActiveSection('reviews');
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'payment':
        return (
          <div className="container mx-auto px-4 py-12">
            <PaymentForm 
              language={language}
              onSubmit={(data) => console.log('Payment submitted:', data)}
            />
          </div>
        );
      case 'reviews':
        return (
          <div className="container mx-auto px-4 py-12">
            <ReviewsSection 
              language={language}
              isAuthenticated={isAuthenticated}
              onSubmitReview={(review) => console.log('Review submitted:', review)}
            />
          </div>
        );
      default:
        return (
          <HeroSection 
            language={language}
            onGetStarted={handleGetStarted}
            onLearnMore={handleLearnMore}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header 
        currentLanguage={language}
        onLanguageChange={setLanguage}
        isAuthenticated={isAuthenticated}
        onLogin={handleLogin}
        onRegister={handleRegister}
      />

      {/* Navigation Tabs - Only show when not on hero */}
      {activeSection !== 'hero' && (
        <div className="border-b border-border/50 bg-background/95 backdrop-blur-lg sticky top-16 z-40">
          <div className="container mx-auto px-4">
            <div className="flex space-x-6 py-4">
              <Button 
                variant="ghost"
                onClick={() => setActiveSection('hero')}
                data-testid="nav-hero"
              >
                {t.hero}
              </Button>
              <Button 
                variant={activeSection === 'payment' ? 'default' : 'ghost'}
                onClick={() => setActiveSection('payment')}
                data-testid="nav-payment"
              >
                {t.payment}
              </Button>
              <Button 
                variant={activeSection === 'reviews' ? 'default' : 'ghost'}
                onClick={() => setActiveSection('reviews')}
                data-testid="nav-reviews"
              >
                {t.reviews}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="relative">
        {renderContent()}
      </main>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        language={language}
        defaultTab={authModalTab}
      />

      {/* Footer */}
      <footer className="border-t border-border/50 bg-background/95 backdrop-blur-lg">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                  <div className="w-3 h-3 bg-primary-foreground rounded-sm" />
                </div>
                <span className="font-space font-bold">STARLINK</span>
              </div>
              <p className="text-sm text-muted-foreground">
                {language === 'ru' && 'Передовые спутниковые технологии для глобального подключения.'}
                {language === 'en' && 'Advanced satellite technology for global connectivity.'}
                {language === 'uz' && 'Global ulanish uchun ilgʻor sunʼiy yoʻldosh texnologiyalari.'}
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-semibold">
                {language === 'ru' && 'Документы'}
                {language === 'en' && 'Documents'}
                {language === 'uz' && 'Hujjatlar'}
              </h3>
              <div className="space-y-2 text-sm">
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors">
                  {language === 'ru' && 'Лицензионное соглашение'}
                  {language === 'en' && 'License Agreement'}
                  {language === 'uz' && 'Litsenziya shartnomasi'}
                </a>
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors">
                  {language === 'ru' && 'Документы о честности'}
                  {language === 'en' && 'Trust Documents'}
                  {language === 'uz' && 'Ishonch hujjatlari'}
                </a>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-semibold">
                {language === 'ru' && 'Контакты'}
                {language === 'en' && 'Contact'}
                {language === 'uz' && 'Aloqa'}
              </h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>support@starlink.com</p>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border/50 mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>© 2024 Starlink Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}