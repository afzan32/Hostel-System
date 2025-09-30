import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { useAppContext, UserRole } from '../contexts/AppContext';
import { Eye, EyeOff, User, Shield, Users } from 'lucide-react';
import logoLight from 'figma:asset/543fbafe3fbfc9444191df446011391806d04ffc.png';
import logoDark from 'figma:asset/d7258ceab22c9d60639ef081a37a93c6e6c481c6.png';
import { RegisterPage } from './RegisterPage';

export const LoginPage: React.FC = () => {
  const { login, settings } = useAppContext();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [autoDetectedRole, setAutoDetectedRole] = useState<UserRole | null>(null);
  const [showRegister, setShowRegister] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
    
    // Auto-detect role based on username pattern
    if (name === 'username' && value) {
      if (value.match(/^CS\d{7}$/)) {
        setAutoDetectedRole('student');
      } else if (value.includes('security') || value.includes('guard')) {
        setAutoDetectedRole('security');
      } else if (value.includes('warden') || value.includes('admin')) {
        setAutoDetectedRole('warden');
      } else {
        setAutoDetectedRole(null);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Determine role based on auto-detection or try all roles
    const rolesToTry: UserRole[] = autoDetectedRole ? [autoDetectedRole] : ['student', 'security', 'warden'];

    try {
      let success = false;
      for (const role of rolesToTry) {
        success = login({ ...formData, role });
        if (success) break;
      }
      
      if (!success) {
        setError('Invalid credentials. Please check your username and password.');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getIconForRole = (role: UserRole) => {
    switch (role) {
      case 'student':
        return <User className="w-4 h-4" />;
      case 'security':
        return <Shield className="w-4 h-4" />;
      case 'warden':
        return <Users className="w-4 h-4" />;
    }
  };

  const getRoleDisplay = () => {
    if (autoDetectedRole) {
      const roleNames = {
        student: t.student,
        security: t.security,
        warden: t.warden
      };
      return (
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-4">
          {getIconForRole(autoDetectedRole)}
          <span>{roleNames[autoDetectedRole]} {t.detected}</span>
        </div>
      );
    }
    return null;
  };

  const translations = {
    English: {
      title: 'Hostel Key',
      subtitle: 'Digital',
      description: 'Sign in to access your dashboard',
      student: 'Student',
      security: 'Security',
      warden: 'Warden',
      username: 'Username or Registration Number',
      password: 'Password',
      signin: 'Sign In',
      demo: 'Demo Credentials',
      detected: 'Detected',
      showPassword: 'Show password',
      hidePassword: 'Hide password'
    },
    'தமிழ்': {
      title: 'விடுதி சாவி',
      subtitle: 'டிஜிட்டல்',
      description: 'உங்கள் டாஷ்போர்டை அணுக உள்நுழையவும்',
      student: 'மாணவர்',
      security: 'பாதுகாப்பு',
      warden: 'வார்டன்',
      username: 'பயனர்பெயர் அல்லது பதிவு எண்',
      password: 'கடவுச்சொல்',
      signin: 'உள்நுழையவும்',
      demo: 'டெமோ சான்றுகள்',
      detected: 'கண்டறியப்பட்டது',
      showPassword: 'கடவுச்சொல்லைக் காட்டு',
      hidePassword: 'கடவுச்சொல்லை மறைக்க'
    },
    'සිංහල': {
      title: 'නේවාසික මූලික',
      subtitle: 'ඩිජිටල්',
      description: 'ඔබේ උපකරණ පුවරුවට ප්‍රවේශ වීමට පුරනය වන්න',
      student: 'ශිෂ්‍යා',
      security: 'ආරක්ෂාව',
      warden: 'වාර්ඩන්',
      username: 'පරිශීලක නාමය හෝ ලියාපදිංචි අංකය',
      password: 'මුර පදය',
      signin: 'පුරනය වන්න',
      demo: 'ප්‍රදර්ශන අක්තපත්‍ර',
      detected: 'හඳුනාගන්නා ලදී',
      showPassword: 'මුර පදය පෙන්වන්න',
      hidePassword: 'මුර පදය සඟවන්න'
    }
  };

  const t = translations[settings.language];

  if (showRegister) {
    return <RegisterPage onBack={() => setShowRegister(false)} />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-700 p-4">
      <div className="w-full max-w-md mx-auto">
        <Card className="backdrop-blur-sm bg-white/90 dark:bg-slate-800/90 border-0 shadow-2xl rounded-3xl overflow-hidden">
          <CardContent className="p-8">
            {/* Logo */}
            <div className="text-center mb-8">
              <div className="mb-6 flex justify-center">
                <img
                  src={settings.theme === 'dark' ? logoDark : logoLight}
                  alt="Hostel Key Digital"
                  className="h-24 w-auto"
                />
              </div>
            </div>

            {/* Sign in title */}
            <div className="text-center mb-8">
              <h1 className="text-2xl text-foreground">Sign in</h1>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-sm text-foreground">
                  Registration Number / Username
                </Label>
                <Input
                  id="username"
                  name="username"
                  type="text"
                  placeholder="Enter your registration number or username"
                  value={formData.username}
                  onChange={handleInputChange}
                  required
                  className="h-12 text-base rounded-xl bg-gray-100 border-0 focus:ring-2 focus:ring-primary focus:bg-white transition-all"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm text-foreground">
                  Password
                </Label>
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                  className="h-12 text-base rounded-xl bg-gray-100 border-0 focus:ring-2 focus:ring-primary focus:bg-white transition-all"
                />
              </div>

              {error && (
                <Alert variant="destructive" className="rounded-xl">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button 
                type="submit" 
                className="w-full h-12 text-base rounded-xl bg-slate-900 hover:bg-slate-800 text-white transition-all duration-200 shadow-lg hover:shadow-xl font-medium" 
                disabled={loading}
              >
                {loading ? 'Signing in...' : 'Sign in'}
              </Button>
            </form>

            {/* Register link */}
            <div className="text-center mt-6">
              <p className="text-sm text-muted-foreground">
                New student? <span 
                  className="text-primary cursor-pointer hover:underline"
                  onClick={() => setShowRegister(true)}
                >
                  Register here
                </span>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};