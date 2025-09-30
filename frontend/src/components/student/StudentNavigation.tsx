import React from 'react';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Separator } from '../ui/separator';
import { useAppContext } from '../../contexts/AppContext';
import { Home, Moon, Settings, LogOut, User } from 'lucide-react';

interface StudentNavigationProps {
  currentPage: string;
  onPageChange: (page: 'dashboard' | 'nightPass' | 'settings') => void;
}

export const StudentNavigation: React.FC<StudentNavigationProps> = ({ 
  currentPage, 
  onPageChange 
}) => {
  const { logout, settings, currentUser } = useAppContext();

  const translations = {
    English: {
      dashboard: 'Dashboard',
      nightPass: 'Night Pass',
      settings: 'Settings',
      logout: 'Logout'
    },
    'தமிழ்': {
      dashboard: 'டாஷ்போர்டு',
      nightPass: 'இரவு பாஸ்',
      settings: 'அமைப்புகள்',
      logout: 'வெளியேறு'
    },
    'සිංහල': {
      dashboard: 'උපකරණ පුවරුව',
      nightPass: 'රාත්‍රී පාස්',
      settings: 'සැකසීම්',
      logout: 'ඉවත්වන්න'
    }
  };

  const t = translations[settings.language];

  const menuItems = [
    { id: 'dashboard', label: t.dashboard, icon: Home },
    { id: 'nightPass', label: t.nightPass, icon: Moon },
    { id: 'settings', label: t.settings, icon: Settings },
  ];

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <nav className="p-4 space-y-4">
      {/* Profile Section */}
      <div className="mb-6">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-primary/5 border border-primary/10">
          <Avatar className="h-10 w-10 ring-2 ring-primary/20">
            <AvatarFallback className="bg-primary text-primary-foreground text-sm font-medium">
              {currentUser ? getInitials(currentUser.name) : 'ST'}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">
              {currentUser?.name || 'Student'}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {currentUser?.registrationNumber}
            </p>
            {currentUser?.roomNumber && (
              <p className="text-xs text-primary">
                Room {currentUser.roomNumber}
              </p>
            )}
          </div>
        </div>
      </div>

      <Separator className="my-4" />

      {/* Navigation Items */}
      <div className="space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <Button
              key={item.id}
              variant={currentPage === item.id ? "default" : "ghost"}
              className="w-full justify-start h-11 rounded-xl"
              onClick={() => onPageChange(item.id as any)}
            >
              <Icon className="w-4 h-4 mr-3" />
              {item.label}
            </Button>
          );
        })}
      </div>
      
      <Separator className="my-4" />

      {/* Logout */}
      <Button
        variant="ghost"
        className="w-full justify-start h-11 rounded-xl text-destructive hover:text-destructive hover:bg-destructive/5"
        onClick={logout}
      >
        <LogOut className="w-4 h-4 mr-3" />
        {t.logout}
      </Button>
    </nav>
  );
};