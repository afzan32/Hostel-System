import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';
import { useAppContext } from '../../contexts/AppContext';
import { StudentNavigation } from './StudentNavigation';
import { KeyReceiveForm } from './KeyReceiveForm';
import { KeyGiveForm } from './KeyGiveForm';
import { NightPassForm } from './NightPassForm';
import { StudentSettings } from './StudentSettings';
import { Menu, Key, KeyRound } from 'lucide-react';

type StudentPage = 'dashboard' | 'keyReceive' | 'keyGive' | 'nightPass' | 'settings';

export const StudentDashboard: React.FC = () => {
  const { currentUser, rooms, students, settings, nightPasses, keyTransactions, updateSettings } = useAppContext();
  const [currentPage, setCurrentPage] = useState<StudentPage>('dashboard');
  const [isNavOpen, setIsNavOpen] = useState(false);

  if (!currentUser || currentUser.role !== 'student') {
    return <div>Access denied</div>;
  }

  const currentRoom = rooms.find(room => room.number === currentUser.roomNumber);
  const roommates = students.filter(s => s.roomNumber === currentUser.roomNumber && s.isApproved);
  const canUseKeyButtons = settings.enableKeyButtons || false;

  const translations = {
    English: {
      room: 'Room',
      keyReceived: 'Key with students',
      keyNotReceived: 'Key with security',
      receiveKey: 'Receive Key',
      giveKey: 'Give Key',
      roommates: 'Roommates',
      accessNotGranted: 'Key access disabled'
    },
    'தமிழ்': {
      room: 'அறை',
      keyReceived: 'மாணவர்களிடம் சாவி',
      keyNotReceived: 'பாதுகாப்பிடம் சாவி',
      receiveKey: 'சாவி பெறுக',
      giveKey: 'சாவி கொடுக்க',
      roommates: 'அறைத் தோழர்கள்',
      accessNotGranted: 'சாவி அணுகல் முடக்கப்பட்டது'
    },
    'සිංහල': {
      room: 'කාමරය',
      keyReceived: 'ශිෂ්‍යයන් සතුව යතුර',
      keyNotReceived: 'ආරක්ෂාව සතුව යතුර',
      receiveKey: 'යතුර ලබාගන්න',
      giveKey: 'යතුර ලබාදෙන්න',
      roommates: 'කාමර සාකච්ඡා',
      accessNotGranted: 'යතුර ප්‍රවේශය අබල කර ඇත'
    }
  };

  const t = translations[settings.language];

  // Function to handle returning from key forms and disabling toggle
  const handleKeyFormBack = () => {
    updateSettings({ enableKeyButtons: false });
    setCurrentPage('dashboard');
  };

  const renderDashboard = () => (
    <div className="p-4 space-y-6">
      {/* Room Status Card */}
      <Card 
        className="transform transition-all duration-300 hover:scale-105 shadow-2xl relative overflow-hidden border-2"
        style={{
          background: settings.colorBlind 
            ? (currentRoom?.hasKey 
                ? 'var(--room-with-students-colorblind)'
                : 'var(--room-with-security-colorblind)')
            : (currentRoom?.hasKey 
                ? 'var(--room-with-students)'
                : 'var(--room-with-security)'),
          borderColor: settings.colorBlind
            ? (currentRoom?.hasKey ? '#3b82f6' : '#f59e0b')
            : (currentRoom?.hasKey ? '#10b981' : '#ef4444'),
          boxShadow: '0 20px 40px rgba(0,0,0,0.1), 0 15px 30px rgba(0,0,0,0.05)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-white/20 transform -skew-x-12"></div>
        <CardContent className="p-6 relative z-10">
          <div className="text-center">
            <h2 className="text-3xl mb-4 text-foreground">{t.room} {currentUser.roomNumber}</h2>
            <p className="text-lg mb-4 text-foreground">
              {currentRoom?.hasKey ? t.keyReceived : t.keyNotReceived}
            </p>
            
            <div className="space-y-2">
              <h3 className="text-lg text-foreground">{t.roommates}:</h3>
              {roommates.map((roommate) => (
                <div 
                  key={roommate.id} 
                  className={`p-3 rounded-xl shadow-lg transform transition-all hover:scale-105 ${
                    roommate.id === currentUser.id 
                      ? 'bg-gradient-to-r from-blue-100 to-blue-200 dark:from-blue-900/50 dark:to-blue-800/50 border border-blue-300' 
                      : 'bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 border border-gray-200'
                  }`}
                >
                  <p className="text-foreground">{roommate.name}</p>
                  <p className="text-sm text-muted-foreground">{roommate.registrationNumber}</p>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Action Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <Button
          size="lg"
          variant={canUseKeyButtons ? "default" : "secondary"}
          disabled={!canUseKeyButtons}
          onClick={() => setCurrentPage('keyReceive')}
          className="h-20 flex flex-col items-center justify-center space-y-2 transform transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl rounded-xl"
          style={{
            background: canUseKeyButtons ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : undefined,
            boxShadow: canUseKeyButtons ? '0 8px 25px rgba(102, 126, 234, 0.3)' : undefined
          }}
        >
          <Key className="w-6 h-6" />
          <span>{t.receiveKey}</span>
        </Button>
        
        <Button
          size="lg"
          variant={canUseKeyButtons ? "default" : "secondary"}
          disabled={!canUseKeyButtons}
          onClick={() => setCurrentPage('keyGive')}
          className="h-20 flex flex-col items-center justify-center space-y-2 transform transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl rounded-xl"
          style={{
            background: canUseKeyButtons ? 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' : undefined,
            boxShadow: canUseKeyButtons ? '0 8px 25px rgba(79, 172, 254, 0.3)' : undefined
          }}
        >
          <KeyRound className="w-6 h-6" />
          <span>{t.giveKey}</span>
        </Button>
      </div>

      {!canUseKeyButtons && (
        <p className="text-center text-sm text-muted-foreground">
          {t.accessNotGranted}
        </p>
      )}
    </div>
  );

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'keyReceive':
        return <KeyReceiveForm onBack={handleKeyFormBack} />;
      case 'keyGive':
        return <KeyGiveForm onBack={handleKeyFormBack} />;
      case 'nightPass':
        return <NightPassForm onBack={() => setCurrentPage('dashboard')} />;
      case 'settings':
        return <StudentSettings onBack={() => setCurrentPage('dashboard')} />;
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b">
        <Sheet open={isNavOpen} onOpenChange={setIsNavOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64">
            <SheetHeader>
              <SheetTitle className="text-center">Digital Key</SheetTitle>
            </SheetHeader>
            <StudentNavigation 
              currentPage={currentPage}
              onPageChange={(page) => {
                setCurrentPage(page);
                setIsNavOpen(false);
              }}
            />
          </SheetContent>
        </Sheet>
        <h1 className="text-xl">Student Dashboard</h1>
        <div className="w-10"></div> {/* Spacer for centering */}
      </div>

      {/* Desktop Layout */}
      <div className="md:flex">
        {/* Desktop Sidebar */}
        <div className="hidden md:block w-64 border-r min-h-screen">
          <div className="p-4 border-b">
            <h1 className="text-xl text-center">Digital Key</h1>
          </div>
          <StudentNavigation 
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {renderCurrentPage()}
        </div>
      </div>
    </div>
  );
};