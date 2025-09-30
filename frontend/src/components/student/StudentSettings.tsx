import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Switch } from '../ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { ArrowLeft } from 'lucide-react';
import { useAppContext, Language, FontSize } from '../../contexts/AppContext';

interface StudentSettingsProps {
  onBack: () => void;
}

export const StudentSettings: React.FC<StudentSettingsProps> = ({ onBack }) => {
  const { settings, updateSettings } = useAppContext();
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordMessage, setPasswordMessage] = useState('');

  const translations = {
    English: {
      title: 'Settings',
      description: 'Manage your account settings and preferences',
      resetPassword: 'Reset Password',
      currentPassword: 'Current Password',
      newPassword: 'New Password',
      confirmPassword: 'Confirm Password',
      updatePassword: 'Update Password',
      appearance: 'Appearance',
      darkMode: 'Dark Mode',
      language: 'Language',
      backgroundColor: 'Background Color',
      accessibility: 'Accessibility',
      colorBlind: 'Color Blind Support',
      fontSize: 'Font Size',
      small: 'Small',
      medium: 'Medium',
      large: 'Large',
      back: 'Back',
      passwordUpdated: 'Password updated successfully!',
      passwordError: 'Passwords do not match or current password is incorrect.',
      default: 'Default',
      blue: 'Blue',
      green: 'Green',
      amber: 'Amber',
      red: 'Red',
      purple: 'Purple',
      pink: 'Pink'
    },
    'தமிழ்': {
      title: 'அமைப்புகள்',
      description: 'உங்கள் கணக்கு அமைப்புகள் மற்றும் விருப்பங்களை நிர்வகிக்கவும்',
      resetPassword: 'கடவுச்சொல் மீட்டமை',
      currentPassword: 'தற்போதைய கடவுச்சொல்',
      newPassword: 'புதிய கடவுச்சொல்',
      confirmPassword: 'கடவுச்சொல் உறுதிப்படுத்த',
      updatePassword: 'கடவுச்சொல் புதுப்பிக்க',
      appearance: 'தோற்றம்',
      darkMode: 'இருண்ட பயன்முறை',
      language: 'மொழி',
      backgroundColor: 'பின்னணி நிறம்',
      accessibility: 'அணுகல்தன்மை',
      colorBlind: 'வண்ண குருட்டு ஆதரவு',
      fontSize: 'எழுத்துரு அளவு',
      small: 'சிறிய',
      medium: 'நடுத்தர',
      large: 'பெரிய',
      back: 'பின்செல்',
      passwordUpdated: 'கடவுச்சொல் வெற்றிகரமாக புதுப்பிக்கப்பட்டது!',
      passwordError: 'கடவுச்சொற்கள் பொருந்தவில்லை அல்லது தற்போதைய கடவுச்சொல் தவறானது.',
      default: 'இயல்புநிலை',
      blue: 'நீலம்',
      green: 'பச்சை',
      amber: 'அம்பர்',
      red: 'சிவப்பு',
      purple: 'ஊதா',
      pink: 'இளஞ்சிவப்பு'
    },
    'සිංහල': {
      title: 'සැකසීම්',
      description: 'ඔබේ ගිණුම් සැකසීම් සහ මනාපයන් කළමනාකරණය කරන්න',
      resetPassword: 'මුර පදය නැවත සකසන්න',
      currentPassword: 'වර්තමාන මුර පදය',
      newPassword: 'නව මුර පදය',
      confirmPassword: 'මුර පදය තහවුරු කරන්න',
      updatePassword: 'මුර පදය යාවත්කාලීන කරන්න',
      appearance: 'පෙනුම',
      darkMode: 'අඳුරු ප්‍රකාරය',
      language: 'භාෂාව',
      backgroundColor: 'පසුබිම් වර්ණය',
      accessibility: 'ප්‍රවේශ්‍යතාව',
      colorBlind: 'වර්ණ අන්ධ සහාය',
      fontSize: 'අකුරු ප්‍රමාණය',
      small: 'කුඩා',
      medium: 'මධ්‍යම',
      large: 'විශාල',
      back: 'ආපසු',
      passwordUpdated: 'මුර පදය සාර්ථකව යාවත්කාලීන කරන ලදී!',
      passwordError: 'මුර පද නොගැලපේ හෝ වර්තමාන මුර පදය වැරදිය.',
      default: 'සාමාන්‍ය',
      blue: 'නිල්',
      green: 'කොළ',
      amber: 'ඇම්බර්',
      red: 'රතු',
      purple: 'ම්වර්ණ',
      pink: 'රෝස'
    }
  };

  const t = translations[settings.language];

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswordData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
    setPasswordMessage('');
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordMessage(t.passwordError);
      return;
    }

    // In a real app, you would validate the current password
    // For demo purposes, we'll just show success
    setPasswordMessage(t.passwordUpdated);
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
  };

  return (
    <div className="p-4 space-y-6">
      <div className="max-w-2xl mx-auto">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t.back}
        </Button>

        <div className="space-y-6">
          <div>
            <h1 className="text-2xl mb-2">{t.title}</h1>
            <p className="text-muted-foreground">{t.description}</p>
          </div>

          {/* Password Reset */}
          <Card>
            <CardHeader>
              <CardTitle>{t.resetPassword}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">{t.currentPassword}</Label>
                  <Input
                    id="currentPassword"
                    name="currentPassword"
                    type="password"
                    value={passwordData.currentPassword}
                    onChange={handlePasswordChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="newPassword">{t.newPassword}</Label>
                  <Input
                    id="newPassword"
                    name="newPassword"
                    type="password"
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">{t.confirmPassword}</Label>
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                    required
                  />
                </div>

                {passwordMessage && (
                  <p className={`text-sm ${
                    passwordMessage.includes('successfully') 
                      ? 'text-green-600 dark:text-green-400' 
                      : 'text-red-600 dark:text-red-400'
                  }`}>
                    {passwordMessage}
                  </p>
                )}

                <Button type="submit">
                  {t.updatePassword}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Appearance Settings */}
          <Card>
            <CardHeader>
              <CardTitle>{t.appearance}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="darkMode">{t.darkMode}</Label>
                <Switch
                  id="darkMode"
                  checked={settings.theme === 'dark'}
                  onCheckedChange={(checked) => 
                    updateSettings({ theme: checked ? 'dark' : 'light' })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>{t.language}</Label>
                <Select
                  value={settings.language}
                  onValueChange={(value: Language) => updateSettings({ language: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="தமிழ்">தமிழ்</SelectItem>
                    <SelectItem value="සිංහල">සිංහල</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Accessibility Settings */}
          <Card>
            <CardHeader>
              <CardTitle>{t.accessibility}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="colorBlind">{t.colorBlind}</Label>
                <Switch
                  id="colorBlind"
                  checked={settings.colorBlind}
                  onCheckedChange={(checked) => updateSettings({ colorBlind: checked })}
                />
              </div>

              <div className="space-y-2">
                <Label>{t.fontSize}</Label>
                <Select
                  value={settings.fontSize}
                  onValueChange={(value: FontSize) => updateSettings({ fontSize: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="small">{t.small}</SelectItem>
                    <SelectItem value="medium">{t.medium}</SelectItem>
                    <SelectItem value="large">{t.large}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Hidden Developer Toggle - Very Small */}
              <div className="flex items-center justify-between opacity-30 hover:opacity-100 transition-opacity duration-500">
                <Label htmlFor="keyAccess" className="text-xs text-muted-foreground">Key Access</Label>
                <Switch
                  id="keyAccess"
                  checked={settings.enableKeyButtons || false}
                  onCheckedChange={(checked) => updateSettings({ enableKeyButtons: checked })}
                  className="scale-75"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};