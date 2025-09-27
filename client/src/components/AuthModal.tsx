import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Eye, EyeOff, Mail, Phone, User } from 'lucide-react';

type Language = 'ru' | 'en' | 'uz';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  language?: Language;
  defaultTab?: 'login' | 'register';
}

export default function AuthModal({ 
  isOpen, 
  onClose, 
  language = 'ru', 
  defaultTab = 'login' 
}: AuthModalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const translations = {
    ru: {
      login: 'Войти',
      register: 'Регистрация',
      loginTitle: 'Вход в систему',
      loginDesc: 'Введите свои данные для входа',
      registerTitle: 'Создание аккаунта',
      registerDesc: 'Заполните форму для регистрации',
      email: 'Email',
      password: 'Пароль',
      confirmPassword: 'Подтвердите пароль',
      fullName: 'Полное имя',
      phone: 'Номер телефона',
      submit: 'Продолжить',
      noAccount: 'Нет аккаунта?',
      hasAccount: 'Уже есть аккаунт?',
      signUp: 'Зарегистрироваться',
      signIn: 'Войти'
    },
    en: {
      login: 'Login',
      register: 'Register',
      loginTitle: 'Sign in to your account',
      loginDesc: 'Enter your credentials to access your account',
      registerTitle: 'Create an account',
      registerDesc: 'Fill out the form to register',
      email: 'Email',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      fullName: 'Full Name',
      phone: 'Phone Number',
      submit: 'Continue',
      noAccount: "Don't have an account?",
      hasAccount: 'Already have an account?',
      signUp: 'Sign up',
      signIn: 'Sign in'
    },
    uz: {
      login: 'Kirish',
      register: 'Roʻyxat',
      loginTitle: 'Hisobingizga kiring',
      loginDesc: 'Hisobingizga kirish uchun maʼlumotlaringizni kiriting',
      registerTitle: 'Hisob yarating',
      registerDesc: 'Roʻyxatdan oʻtish uchun formani toʻldirig',
      email: 'Email',
      password: 'Parol',
      confirmPassword: 'Parolni tasdiqlang',
      fullName: 'Toʻliq ism',
      phone: 'Telefon raqami',
      submit: 'Davom etish',
      noAccount: 'Hisobingiz yoʻqmi?',
      hasAccount: 'Hisobingiz bormi?',
      signUp: 'Roʻyxatdan oʻtish',
      signIn: 'Kirish'
    }
  };

  const t = translations[language];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login attempt:', loginData);
    // TODO: Remove mock functionality - implement real login
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Register attempt:', registerData);
    // TODO: Remove mock functionality - implement real registration
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md border-border/50 bg-card/95 backdrop-blur-lg">
        <Tabs defaultValue={defaultTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login" data-testid="tab-login">{t.login}</TabsTrigger>
            <TabsTrigger value="register" data-testid="tab-register">{t.register}</TabsTrigger>
          </TabsList>
          
          <TabsContent value="login">
            <Card className="border-0 bg-transparent">
              <CardHeader className="space-y-1">
                <CardTitle className="text-xl font-space">{t.loginTitle}</CardTitle>
                <CardDescription>{t.loginDesc}</CardDescription>
              </CardHeader>
              <form onSubmit={handleLogin}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-email">{t.email}</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="login-email"
                        type="email"
                        placeholder="example@email.com"
                        className="pl-10 border-border/50 hover-elevate"
                        value={loginData.email}
                        onChange={(e) => setLoginData(prev => ({ ...prev, email: e.target.value }))}
                        data-testid="input-login-email"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="login-password">{t.password}</Label>
                    <div className="relative">
                      <Input
                        id="login-password"
                        type={showPassword ? "text" : "password"}
                        className="pr-10 border-border/50 hover-elevate"
                        value={loginData.password}
                        onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                        data-testid="input-login-password"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                        data-testid="button-toggle-password"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col space-y-4">
                  <Button type="submit" className="w-full" data-testid="button-login-submit">
                    {t.submit}
                  </Button>
                  <p className="text-sm text-muted-foreground text-center">
                    {t.noAccount}{' '}
                    <button
                      type="button"
                      className="text-primary hover:underline"
                      onClick={() => {}}
                      data-testid="link-to-register"
                    >
                      {t.signUp}
                    </button>
                  </p>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
          
          <TabsContent value="register">
            <Card className="border-0 bg-transparent">
              <CardHeader className="space-y-1">
                <CardTitle className="text-xl font-space">{t.registerTitle}</CardTitle>
                <CardDescription>{t.registerDesc}</CardDescription>
              </CardHeader>
              <form onSubmit={handleRegister}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="register-name">{t.fullName}</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="register-name"
                        placeholder="Иван Петров"
                        className="pl-10 border-border/50 hover-elevate"
                        value={registerData.fullName}
                        onChange={(e) => setRegisterData(prev => ({ ...prev, fullName: e.target.value }))}
                        data-testid="input-register-name"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="register-email">{t.email}</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="register-email"
                        type="email"
                        placeholder="example@email.com"
                        className="pl-10 border-border/50 hover-elevate"
                        value={registerData.email}
                        onChange={(e) => setRegisterData(prev => ({ ...prev, email: e.target.value }))}
                        data-testid="input-register-email"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="register-phone">{t.phone}</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="register-phone"
                        type="tel"
                        placeholder="+998 90 123 45 67"
                        className="pl-10 border-border/50 hover-elevate"
                        value={registerData.phone}
                        onChange={(e) => setRegisterData(prev => ({ ...prev, phone: e.target.value }))}
                        data-testid="input-register-phone"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="register-password">{t.password}</Label>
                    <Input
                      id="register-password"
                      type="password"
                      className="border-border/50 hover-elevate"
                      value={registerData.password}
                      onChange={(e) => setRegisterData(prev => ({ ...prev, password: e.target.value }))}
                      data-testid="input-register-password"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="register-confirm-password">{t.confirmPassword}</Label>
                    <Input
                      id="register-confirm-password"
                      type="password"
                      className="border-border/50 hover-elevate"
                      value={registerData.confirmPassword}
                      onChange={(e) => setRegisterData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                      data-testid="input-register-confirm-password"
                      required
                    />
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col space-y-4">
                  <Button type="submit" className="w-full" data-testid="button-register-submit">
                    {t.submit}
                  </Button>
                  <p className="text-sm text-muted-foreground text-center">
                    {t.hasAccount}{' '}
                    <button
                      type="button"
                      className="text-primary hover:underline"
                      onClick={() => {}}
                      data-testid="link-to-login"
                    >
                      {t.signIn}
                    </button>
                  </p>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}