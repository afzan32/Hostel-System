import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Badge } from '../ui/badge';
import { useAppContext } from '../../contexts/AppContext';
import { WardenNavigation } from './WardenNavigation';
import { StudentManagement } from './StudentManagement';
import { SecurityManagement } from './SecurityManagement';
import { WardenSettings } from './WardenSettings';
import { Menu, AlertCircle } from 'lucide-react';

type WardenPage = 'dashboard' | 'students' | 'securities' | 'settings';

export const WardenDashboard: React.FC = () => {
  const { 
    currentUser, 
    rooms, 
    students, 
    nightPasses,
    updateNightPass,
    settings 
  } = useAppContext();
  
  const [currentPage, setCurrentPage] = useState<WardenPage>('dashboard');
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const [isNavOpen, setIsNavOpen] = useState(false);

  if (!currentUser || currentUser.role !== 'warden') {
    return <div>Access denied</div>;
  }

  const selectedRoomData = selectedRoom ? rooms.find(r => r.number === selectedRoom) : null;
  const roomStudents = selectedRoomData ? students.filter(s => selectedRoomData.students.includes(s.id) && s.isApproved) : [];
  
  // Get pending night passes for selected room
  const roomNightPasses = selectedRoom ? 
    nightPasses.filter(np => np.roomNumber === selectedRoom && np.status === 'pending') : [];

  // Get rooms with pending night passes
  const roomsWithNightPasses = new Set(
    nightPasses.filter(np => np.status === 'pending').map(np => np.roomNumber)
  );

  const translations = {
    English: {
      dashboard: 'Warden Dashboard',
      rooms: 'Rooms Overview',
      keyWithStudents: 'Key with Students',
      keyWithSecurity: 'Key with Security',
      roomNumber: 'Room',
      students: 'Students',
      nightPassPending: 'Night Pass Pending',
      nightPassRequests: 'Night Pass Requests',
      approveNightPass: 'Approve Night Pass',
      rejectNightPass: 'Reject Night Pass',
      closeDialog: 'Close',
      studentName: 'Student Name',
      registrationNumber: 'Registration Number',
      date: 'Date',
      arrivalTime: 'Arrival Time',
      dispatchTime: 'Dispatch Time',
      reason: 'Reason',
      approved: 'Approved',
      rejected: 'Rejected'
    },
    'தமிழ்': {
      dashboard: 'வார்டன் டாஷ்போர்டு',
      rooms: 'அறைகள் கண்ணோட்டம்',
      keyWithStudents: 'மாணவர்களிடம் சாவி',
      keyWithSecurity: 'பாதுகாப்பிடம் சாவி',
      roomNumber: 'அறை',
      students: 'மாணவர்கள்',
      nightPassPending: 'இரவு பாஸ் நிலுவையில்',
      nightPassRequests: 'இரவு பாஸ் கோரிக்கைகள்',
      approveNightPass: 'இரவு பாஸ் ஒப்புதல்',
      rejectNightPass: 'இரவு பாஸ் நிராகரிப்பு',
      closeDialog: 'மூடு',
      studentName: 'மாணவர் பெயர்',
      registrationNumber: 'பதிவு எண்',
      date: 'தேதி',
      arrivalTime: 'வருகை நேரம்',
      dispatchTime: 'புறப்பாடு நேரம்',
      reason: 'காரணம்',
      approved: 'ஒப்புதல் அளிக்கப்பட்டது',
      rejected: 'நிராகரிக்கப்பட்டது'
    },
    'සිංහල': {
      dashboard: 'වාර්ඩන් උපකරණ පුවරුව',
      rooms: 'කාමර දළ විශ්ලේෂණය',
      keyWithStudents: 'ශිෂ්‍යයන් සතුව යතුර',
      keyWithSecurity: 'ආරක්ෂාව සතුව යතුර',
      roomNumber: 'කාමරය',
      students: 'ශිෂ්‍යයන්',
      nightPassPending: 'රාත්‍රී පාස් පොරොත්තුවෙන්',
      nightPassRequests: 'රාත්‍රී පාස් ඉල්ලීම්',
      approveNightPass: 'රාත්‍රී පාස් අනුමත කරන්න',
      rejectNightPass: 'රාත්‍රී පාස් ප්‍රතික්ෂේප කරන්න',
      closeDialog: 'වසන්න',
      studentName: 'ශිෂ්‍ය නම',
      registrationNumber: 'ලියාපදිංචි අංකය',
      date: 'දිනය',
      arrivalTime: 'පැමිණීමේ වේලාව',
      dispatchTime: 'යැවීමේ වේලාව',
      reason: 'හේතුව',
      approved: 'අනුමත කරන ලදී',
      rejected: 'ප්‍රතික්ෂේප කරන ලදී'
    }
  };

  const t = translations[settings.language];

  const handleRoomClick = (roomNumber: string) => {
    setSelectedRoom(roomNumber);
  };

  const handleNightPassAction = (nightPassId: string, action: 'approved' | 'rejected') => {
    updateNightPass(nightPassId, { status: action });
  };

  const renderRoomGrid = () => (
    <div className="p-6">
      <h2 className="text-2xl mb-6">{t.rooms}</h2>
      
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-700">
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-700 dark:text-purple-300">
              {rooms.length}
            </div>
            <div className="text-sm text-purple-600 dark:text-purple-400">Total Rooms</div>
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
        
        <Card className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border-orange-200 dark:border-orange-700">
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-700 dark:text-orange-300">
              {nightPasses.filter(np => np.status === 'pending').length}
            </div>
            <div className="text-sm text-orange-600 dark:text-orange-400">Pending Night Passes</div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
        {rooms.map((room) => {
          const hasNightPass = roomsWithNightPasses.has(room.number);
          return (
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
                {hasNightPass && (
                  <div className="absolute -top-2 -right-2">
                    <div className="bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center shadow-lg">
                      <AlertCircle className="w-4 h-4" />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'students':
        return <StudentManagement onBack={() => setCurrentPage('dashboard')} />;
      case 'securities':
        return <SecurityManagement onBack={() => setCurrentPage('dashboard')} />;
      case 'settings':
        return <WardenSettings onBack={() => setCurrentPage('dashboard')} />;
      default:
        return renderRoomGrid();
    }
  };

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
            <WardenNavigation 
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
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <DialogTitle className="text-xl">{t.roomNumber} {selectedRoom}</DialogTitle>
                <DialogDescription className="text-sm text-muted-foreground">
                  Warden Administrative Panel
                </DialogDescription>
              </div>
              <div className="ml-auto">
                <Badge className="bg-orange-100 text-orange-700 px-3 py-1">
                  {roomNightPasses.length > 0 ? 'Night Pass Pending' : 'No Pending Requests'}
                </Badge>
              </div>
            </div>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Key Status and Occupancy */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-6 h-6 rounded-full bg-green-600 flex items-center justify-center">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                  <h4 className="font-medium">Key Status</h4>
                </div>
                <Badge className="bg-red-100 text-red-700 px-3 py-1">
                  {selectedRoomData?.hasKey ? 'Available with Security' : 'With Students'}
                </Badge>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-6 h-6 rounded-full bg-gray-400 flex items-center justify-center">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                  <h4 className="font-medium">Occupancy</h4>
                </div>
                <p className="text-sm font-medium">{roomStudents.length} Students</p>
              </div>
            </div>

            {/* Room Occupants */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-6 h-6 rounded-full bg-gray-400 flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <h4 className="font-medium">Room Occupants</h4>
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

            {/* Night Pass Request */}
            {roomNightPasses.length > 0 && (
              <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                  <h4 className="font-medium text-orange-700 dark:text-orange-300">Night Pass Request</h4>
                  <span className="text-xs text-orange-600 dark:text-orange-400">Pending your approval</span>
                </div>
                {roomNightPasses.map((nightPass) => {
                  const student = students.find(s => s.id === nightPass.studentId);
                  return (
                    <div key={nightPass.id} className="space-y-3">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-orange-600">{student?.name.charAt(0)}</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium">{student?.name}</p>
                          <p className="text-xs text-muted-foreground">{student?.registrationNumber}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm ml-11">
                        <div>
                          <p className="text-orange-600">{nightPass.date}</p>
                          <p className="text-xs text-muted-foreground">Date</p>
                        </div>
                        <div>
                          <p className="text-orange-600">{nightPass.arrivalTime} - {nightPass.dispatchTime}</p>
                          <p className="text-xs text-muted-foreground">Duration - Return Time</p>
                        </div>
                      </div>
                      <div className="ml-11">
                        <p className="text-xs text-orange-600">Family emergency - need to visit home</p>
                        <p className="text-xs text-muted-foreground">Reason</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3">
              {roomNightPasses.length > 0 && (
                <Button 
                  onClick={() => handleNightPassAction(roomNightPasses[0].id, 'approved')}
                  className="bg-green-600 hover:bg-green-700 text-white rounded-xl px-6"
                >
                  Approve Night Pass
                </Button>
              )}
              <Button 
                variant="outline" 
                onClick={() => setSelectedRoom(null)}
                className="border-gray-300 text-gray-600 rounded-xl px-6"
              >
                {roomNightPasses.length > 0 ? 'Review Later' : 'Close'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};