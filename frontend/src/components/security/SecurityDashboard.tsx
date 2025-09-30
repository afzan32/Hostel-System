import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Badge } from '../ui/badge';
import { useAppContext } from '../../contexts/AppContext';
import { SecurityNavigation } from './SecurityNavigation';
import { SecuritySettings } from './SecuritySettings';
import { Menu } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

type SecurityPage = 'dashboard' | 'settings';

export const SecurityDashboard: React.FC = () => {
  const { 
    currentUser, 
    rooms, 
    students, 
    updateRoom, 
    keyTransactions, 
    pendingKeyOperation, 
    setPendingKeyOperation,
    settings 
  } = useAppContext();
  
  const [currentPage, setCurrentPage] = useState<SecurityPage>('dashboard');
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const [isNavOpen, setIsNavOpen] = useState(false);

  if (!currentUser || currentUser.role !== 'security') {
    return <div>Access denied</div>;
  }

  const selectedRoomData = selectedRoom ? rooms.find(r => r.number === selectedRoom) : null;
  const roomStudents = selectedRoomData ? students.filter(s => selectedRoomData.students.includes(s.id) && s.isApproved) : [];
  
  // Get latest transaction for this room
  const latestTransaction = selectedRoom ? 
    keyTransactions
      .filter(t => t.roomNumber === selectedRoom)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())[0]
    : null;

  const translations = {
    English: {
      dashboard: 'Security Dashboard',
      rooms: 'Rooms Overview',
      keyWithStudents: 'Key with Students',
      keyWithSecurity: 'Key with Security',
      roomNumber: 'Room',
      students: 'Students',
      giveAccess: 'Give Access',
      accessGranted: 'Access Granted',
      waitingForStudent: 'Waiting for student action...',
      studentSubmitted: 'Student Submitted Form',
      closeDialog: 'OK',
      latestActivity: 'Latest Activity'
    },
    'தமிழ்': {
      dashboard: 'பாதுகாப்பு டாஷ்போர்டு',
      rooms: 'அறைகள் கண்ணோட்டம்',
      keyWithStudents: 'மாணவர்களிடம் சாவி',
      keyWithSecurity: 'பாதுகாப்பிடம் சாவி',
      roomNumber: 'அறை',
      students: 'மாணவர்கள்',
      giveAccess: 'அணுகல் கொடு',
      accessGranted: 'அணுகல் வழங்கப்பட்டது',
      waitingForStudent: 'மாணவர் நடவடிக்கைக்காக காத்திருக்கிறது...',
      studentSubmitted: 'மாணவர் படிவம் சமர்பித்தார்',
      closeDialog: 'சரி',
      latestActivity: 'சமீபத்திய செயல்பாடு'
    },
    'සිංහල': {
      dashboard: 'ආරක්ෂක උපකරණ පුවරුව',
      rooms: 'කාමර දළ විශ්ලේෂණය',
      keyWithStudents: 'ශිෂ්‍යයන් සතුව යතුර',
      keyWithSecurity: 'ආරක්ෂාව සතුව යතුර',
      roomNumber: 'කාමරය',
      students: 'ශිෂ්‍යයන්',
      giveAccess: 'ප්‍රවේශය ලබාදෙන්න',
      accessGranted: 'ප්‍රවේශය ලබාදී ඇත',
      waitingForStudent: 'ශිෂ්‍ය ක්‍රියාමාර්ගය සඳහා බලාපොරොත්තුවෙන්...',
      studentSubmitted: 'ශිෂ්‍යා ආකෘතිය ඉදිරිපත් කළේය',
      closeDialog: 'හරි',
      latestActivity: 'නවතම ක්‍රියාකාරකම'
    }
  };

  const t = translations[settings.language];

  const handleRoomClick = (roomNumber: string) => {
    setSelectedRoom(roomNumber);
  };

  const handleGiveAccess = () => {
    if (selectedRoom) {
      updateRoom(selectedRoom, { accessGranted: true });
      toast.success(`Access granted to Room ${selectedRoom} students for key operations`, {
        description: 'Students can now submit key receive/give forms',
        duration: 4000,
      });
    }
  };

  const handleCloseDialog = () => {
    setSelectedRoom(null);
    if (pendingKeyOperation?.roomNumber === selectedRoom) {
      setPendingKeyOperation(null);
    }
  };

  const renderRoomGrid = () => (
    <div className="p-6">
      <h2 className="text-2xl mb-6">{t.rooms}</h2>
      
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-700">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-700 dark:text-blue-300">
              {rooms.length}
            </div>
            <div className="text-sm text-blue-600 dark:text-blue-400">Total Rooms</div>
          </div>
        </Card>
        
        <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-700">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-700 dark:text-green-300">
              {rooms.filter(r => r.hasKey).length}
            </div>
            <div className="text-sm text-green-600 dark:text-green-400">Keys with Students</div>
          </div>
        </Card>
        
        <Card className="p-4 bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border-red-200 dark:border-red-700">
          <div className="text-center">
            <div className="text-2xl font-bold text-red-700 dark:text-red-300">
              {rooms.filter(r => !r.hasKey).length}
            </div>
            <div className="text-sm text-red-600 dark:text-red-400">Keys with Security</div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
        {rooms.map((room) => (
          <Card
            key={room.number}
            className="cursor-pointer transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl relative border-2"
            onClick={() => handleRoomClick(room.number)}
            style={{
              background: 'var(--dashboard-bg)',
              borderColor: settings.colorBlind
                ? (room.hasKey ? '#3b82f6' : '#f59e0b')
                : (room.hasKey ? '#10b981' : '#ef4444'),
              borderWidth: '3px'
            }}
          >
            <CardContent className="p-4 text-center">
              <div className="text-lg font-semibold text-foreground">{room.number}</div>
              <div className="text-xs mt-1 text-muted-foreground">
                {room.hasKey ? t.keyWithStudents : t.keyWithSecurity}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderSettings = () => (
    <SecuritySettings onBack={() => setCurrentPage('dashboard')} />
  );

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'settings':
        return renderSettings();
      default:
        return renderRoomGrid();
    }
  };

  // Check if we have a pending operation for the selected room
  const hasPendingOperation = pendingKeyOperation?.roomNumber === selectedRoom;

  return (
    <div className="min-h-screen" style={{ background: 'var(--dashboard-bg)' }}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsNavOpen(!isNavOpen)}
        >
          <Menu className="w-6 h-6" />
        </Button>
        <h1 className="text-2xl">{t.dashboard}</h1>
        <div className="w-10"></div> {/* Spacer for centering */}
      </div>

      <div className="flex">
        {/* Navigation Sidebar */}
        {isNavOpen && (
          <div className="w-64 border-r min-h-screen">
            <SecurityNavigation 
              currentPage={currentPage}
              onPageChange={setCurrentPage}
            />
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1">
          {renderCurrentPage()}
        </div>
      </div>

      {/* Room Details Dialog */}
      <Dialog open={!!selectedRoom} onOpenChange={() => setSelectedRoom(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl">{t.roomNumber} {selectedRoom}</DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              Access Control Panel
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Key Status */}
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-green-600 flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full"></div>
              </div>
              <div>
                <h4 className="font-medium">Key Status</h4>
                <p className="text-sm text-muted-foreground">Current Status</p>
              </div>
              <div className="ml-auto">
                <Badge className="bg-black text-white px-3 py-1">
                  {selectedRoomData?.hasKey ? 'With Students' : 'With Security'}
                </Badge>
              </div>
            </div>

            {/* Room Occupants */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-6 h-6 rounded-full bg-gray-400 flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-medium">Room Occupants</h4>
                  <p className="text-sm text-muted-foreground">{roomStudents.length} Students</p>
                </div>
              </div>
              <div className="space-y-2 ml-9">
                {roomStudents.map((student) => (
                  <div key={student.id} className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-blue-600">{student.name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium">{student.name}</p>
                        <p className="text-xs text-muted-foreground">{student.registrationNumber}</p>
                      </div>
                    </div>
                    <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Security Protocol */}
            <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                <h4 className="text-sm font-medium text-blue-700 dark:text-blue-300">Security Protocol</h4>
              </div>
              <p className="text-xs text-blue-600 dark:text-blue-400">
                Granting access will allow students to submit key transaction forms. Monitor key exchange activity closely.
              </p>
            </div>

            {/* Action Button */}
            <Button 
              onClick={handleGiveAccess} 
              className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-xl h-12"
              disabled={selectedRoomData?.accessGranted || hasPendingOperation}
            >
              {selectedRoomData?.accessGranted || hasPendingOperation ? 'Access Granted' : 'Grant Access to Students'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};