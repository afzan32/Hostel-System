import React from 'react';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Separator } from '../ui/separator';
import { useAppContext } from '../../contexts/AppContext';
import { Home, Settings, LogOut } from 'lucide-react';

interface SecurityNavigationProps {
  currentPage: string;
  onPageChange: (page: 'dashboard' | 'settings') => void;
}

export const SecurityNavigation: React.FC<SecurityNavigationProps> = ({ 
  currentPage, 
  onPageChange 
}) => {
  const { logout, settings } = useAppContext();

  const translations = {
    English: {
      dashboard: 'Dashboard',
      settings: 'Settings',
      logout: 'Logout'
    },
    'தமிழ்': {
      dashboard: 'டாஷ்போர்டு',
      settings: 'அமைப்புகள்',
      logout: 'வெளியேறு'
    },
    'සිංහල': {
      dashboard: 'උපකරණ පුවරුව',
      settings: 'සැකසීම්',
      logout: 'ඉවත්වන්න'
    }
  };

  const t = translations[settings.language];

  const menuItems = [
    { id: 'dashboard', label: t.dashboard, icon: Home },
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