import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Globe, User, Menu } from 'lucide-react';

type Language = 'ru' | 'en' | 'uz';

interface HeaderProps {
  currentLanguage?: Language;
  onLanguageChange?: (language: Language) => void;
  isAuthenticated?: boolean;
  onLogin?: () => void;
  onRegister?: () => void;
}

export default function Header({
  currentLanguage = 'ru',
  onLanguageChange = () => {},
  isAuthenticated = false,
  onLogin = () => {},
  onRegister = () => {}
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const languages = {
    ru: 'РУ',
    en: 'EN',
    uz: 'УЗ'
  };

  const translations = {
    ru: {
      login: 'Войти',
      register: 'Регистрация',
      dashboard: 'Панель',
      products: 'Товары',
      reviews: 'Отзывы',
      about: 'О нас'
    },
    en: {
      login: 'Login',
      register: 'Register',
      dashboard: 'Dashboard',
      products: 'Products',
      reviews: 'Reviews',
      about: 'About'
    },
    uz: {
      login: 'Kirish',
      register: 'Roʻyxat',
      dashboard: 'Panel',
      products: 'Mahsulotlar',
      reviews: 'Sharhlar',
      about: 'Biz haqimizda'
    }
  };

  const t = translations[currentLanguage];

  return (
    <header className="relative border-b border-border/50 backdrop-blur-lg bg-background/95 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <div className="w-4 h-4 bg-primary-foreground rounded-sm" />
            </div>
            <h1 className="font-space text-xl font-bold text-foreground hidden sm:block">
              STARLINK
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#products" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-products">
              {t.products}
            </a>
            <a href="#reviews" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-reviews">
              {t.reviews}
            </a>
            <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-about">
              {t.about}
            </a>
          </nav>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            {/* Language Selector */}
            <Select value={currentLanguage} onValueChange={onLanguageChange}>
              <SelectTrigger className="w-20 h-9 border-border/50 hover-elevate" data-testid="select-language">
                <div className="flex items-center space-x-1">
                  <Globe className="w-4 h-4" />
                  <SelectValue />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ru" data-testid="option-ru">РУ</SelectItem>
                <SelectItem value="en" data-testid="option-en">EN</SelectItem>
                <SelectItem value="uz" data-testid="option-uz">УЗ</SelectItem>
              </SelectContent>
            </Select>

            {/* Auth Buttons */}
            {isAuthenticated ? (
              <Button variant="outline" size="sm" className="hidden sm:flex" data-testid="button-dashboard">
                <User className="w-4 h-4 mr-2" />
                {t.dashboard}
              </Button>
            ) : (
              <div className="hidden sm:flex items-center space-x-2">
                <Button variant="ghost" size="sm" onClick={onLogin} data-testid="button-login">
                  {t.login}
                </Button>
                <Button size="sm" onClick={onRegister} data-testid="button-register">
                  {t.register}
                </Button>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border/50 py-4 space-y-4">
            <nav className="flex flex-col space-y-2">
              <a href="#products" className="text-muted-foreground hover:text-foreground transition-colors py-2">
                {t.products}
              </a>
              <a href="#reviews" className="text-muted-foreground hover:text-foreground transition-colors py-2">
                {t.reviews}
              </a>
              <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors py-2">
                {t.about}
              </a>
            </nav>
            
            {isAuthenticated ? (
              <Button variant="outline" size="sm" className="w-full">
                <User className="w-4 h-4 mr-2" />
                {t.dashboard}
              </Button>
            ) : (
              <div className="flex flex-col space-y-2">
                <Button variant="ghost" size="sm" onClick={onLogin} className="w-full">
                  {t.login}
                </Button>
                <Button size="sm" onClick={onRegister} className="w-full">
                  {t.register}
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}