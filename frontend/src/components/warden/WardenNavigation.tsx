import React from 'react';
import { Button } from '../ui/button';
import { useAppContext } from '../../contexts/AppContext';
import { Home, Users, Shield, Settings, LogOut } from 'lucide-react';

interface WardenNavigationProps {
  currentPage: string;
  onPageChange: (page: 'dashboard' | 'students' | 'securities' | 'settings') => void;
}

export const WardenNavigation: React.FC<WardenNavigationProps> = ({ 
  currentPage, 
  onPageChange 
}) => {
  const { logout, settings } = useAppContext();

  const translations = {
    English: {
      dashboard: 'Dashboard',
      students: 'Students',
      securities: 'Hostel Securities',
      settings: 'Settings',
      logout: 'Logout'
    },
    'தமிழ்': {
      dashboard: 'டாஷ்போர்டு',
      students: 'மாணவர்கள்',
      securities: 'விடுதி பாதுகாப்பு',
      settings: 'அமைப்புகள்',
      logout: 'வெளியேறு'
    },
    'සිංහල': {
      dashboard: 'උපකරණ පුවරුව',
      students: 'ශිෂ්‍යයන්',
      securities: 'නේවාසික ආරක්ෂාව',
      settings: 'සැකසීම්',
      logout: 'ඉවත්වන්න'
    }
  };

  const t = translations[settings.language];

  const menuItems = [
    { id: 'dashboard', label: t.dashboard, icon: Home },
    { id: 'students', label: t.students, icon: Users },
    { id: 'securities', label: t.securities, icon: Shield },
    { id: 'settings', label: t.settings, icon: Settings },
  ];

  return (
    <nav className="p-4 space-y-2">
      {menuItems.map((item) => {
        const Icon = item.icon;
        return (
          <Button
            key={item.id}
            variant={currentPage === item.id ? "default" : "ghost"}
            className="w-full justify-start"
            onClick={() => onPageChange(item.id as any)}
          >
            <Icon className="w-4 h-4 mr-2" />
            {item.label}
          </Button>
        );
      })}
      
      <div className="pt-4 border-t">
        <Button
          variant="ghost"
          className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
          onClick={logout}
        >
          <LogOut className="w-4 h-4 mr-2" />
          {t.logout}
        </Button>
      </div>
    </nav>
  );
};