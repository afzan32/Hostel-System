import React, { createContext, useContext, useState, useEffect } from 'react';
import { Student, Security, Warden, Room, NightPass, KeyTransaction } from '../data/mockData';

export type UserRole = 'student' | 'security' | 'warden';
export type Language = 'English' | 'தமிழ்' | 'සිංහල';
export type FontSize = 'small' | 'medium' | 'large';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  registrationNumber?: string;
  username?: string;
  roomNumber?: string;
}

export interface AppSettings {
  theme: 'light' | 'dark';
  language: Language;
  colorBlind: boolean;
  fontSize: FontSize;
  studentBackgroundColor?: 'default' | 'blue' | 'green' | 'amber' | 'red' | 'purple' | 'pink';
  enableKeyButtons?: boolean;
}

interface AppContextType {
  // Authentication
  currentUser: User | null;
  login: (credentials: { username: string; password: string; role: UserRole }) => boolean;
  logout: () => void;
  
  // Settings
  settings: AppSettings;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
  
  // Data management
  rooms: Room[];
  updateRoom: (roomNumber: string, updates: Partial<Room>) => void;
  
  nightPasses: NightPass[];
  addNightPass: (nightPass: Omit<NightPass, 'id' | 'submittedAt'>) => void;
  updateNightPass: (id: string, updates: Partial<NightPass>) => void;
  
  keyTransactions: KeyTransaction[];
  addKeyTransaction: (transaction: Omit<KeyTransaction, 'id' | 'timestamp'>) => void;
  
  students: Student[];
  updateStudent: (id: string, updates: Partial<Student>) => void;
  
  securities: Security[];
  addSecurity: (security: Omit<Security, 'id'>) => void;
  removeSecurity: (id: string) => void;
  
  // UI state
  pendingKeyOperation: {
    roomNumber: string;
    type: 'receive' | 'give';
    studentId: string;
  } | null;
  setPendingKeyOperation: (operation: any) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Import initial data
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [settings, setSettings] = useState<AppSettings>({
    theme: 'light',
    language: 'English',
    colorBlind: false,
    fontSize: 'medium',
    studentBackgroundColor: 'default',
    enableKeyButtons: false
  });
  
  // Data state
  const [rooms, setRooms] = useState<Room[]>([]);
  const [nightPasses, setNightPasses] = useState<NightPass[]>([]);
  const [keyTransactions, setKeyTransactions] = useState<KeyTransaction[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [securities, setSecurities] = useState<Security[]>([]);
  const [pendingKeyOperation, setPendingKeyOperation] = useState<any>(null);

  // Local storage keys
  const STORAGE_KEYS = {
    ROOMS: 'hostel_rooms',
    NIGHT_PASSES: 'hostel_night_passes',
    KEY_TRANSACTIONS: 'hostel_key_transactions',
    SETTINGS: 'hostel_settings',
    CURRENT_USER: 'hostel_current_user'
  };

  // Save to local storage
  const saveToStorage = (key: string, data: any) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  };

  // Load from local storage
  const loadFromStorage = (key: string, defaultValue: any) => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : defaultValue;
    } catch (error) {
      console.error('Error loading from localStorage:', error);
      return defaultValue;
    }
  };

  // Initialize data on mount
  useEffect(() => {
    const initializeData = async () => {
      const mockData = await import('../data/mockData');
      
      // Load from localStorage or use default data
      const storedRooms = loadFromStorage(STORAGE_KEYS.ROOMS, mockData.rooms);
      const storedNightPasses = loadFromStorage(STORAGE_KEYS.NIGHT_PASSES, mockData.nightPasses);
      const storedKeyTransactions = loadFromStorage(STORAGE_KEYS.KEY_TRANSACTIONS, mockData.keyTransactions);
      const storedSettings = loadFromStorage(STORAGE_KEYS.SETTINGS, {
        theme: 'light',
        language: 'English',
        colorBlind: false,
        fontSize: 'medium',
        studentBackgroundColor: 'default',
        enableKeyButtons: false
      });
      const storedCurrentUser = loadFromStorage(STORAGE_KEYS.CURRENT_USER, null);

      setRooms(storedRooms);
      setNightPasses(storedNightPasses);
      setKeyTransactions(storedKeyTransactions);
      setSettings(storedSettings);
      setCurrentUser(storedCurrentUser);
      setStudents([...mockData.students]);
      setSecurities([...mockData.securities]);
    };
    initializeData();
  }, []);

  // Apply theme
  useEffect(() => {
    document.documentElement.className = settings.theme;
    document.documentElement.style.setProperty('--font-size', 
      settings.fontSize === 'small' ? '14px' : 
      settings.fontSize === 'large' ? '18px' : '16px'
    );
    
    // Apply student background color
    if (currentUser?.role === 'student' && settings.studentBackgroundColor !== 'default') {
      const bgMap = {
        blue: settings.theme === 'dark' ? 'var(--student-bg-1)' : 'var(--student-bg-1)',
        green: settings.theme === 'dark' ? 'var(--student-bg-2)' : 'var(--student-bg-2)',
        amber: settings.theme === 'dark' ? 'var(--student-bg-3)' : 'var(--student-bg-3)',
        red: settings.theme === 'dark' ? 'var(--student-bg-4)' : 'var(--student-bg-4)',
        purple: settings.theme === 'dark' ? 'var(--student-bg-5)' : 'var(--student-bg-5)',
        pink: settings.theme === 'dark' ? 'var(--student-bg-6)' : 'var(--student-bg-6)'
      };
      document.documentElement.style.setProperty('--background', bgMap[settings.studentBackgroundColor as keyof typeof bgMap]);
    } else if (currentUser?.role === 'student') {
      document.documentElement.style.removeProperty('--background');
    }
  }, [settings.theme, settings.fontSize, settings.studentBackgroundColor, currentUser?.role]);

  const login = (credentials: { username: string; password: string; role: UserRole }): boolean => {
    const { username, password, role } = credentials;
    
    if (role === 'student') {
      const student = students.find(s => s.registrationNumber === username && s.password === password);
      if (student && student.isApproved) {
        const user = {
          id: student.id,
          name: student.name,
          role: 'student' as UserRole,
          registrationNumber: student.registrationNumber,
          roomNumber: student.roomNumber
        };
        setCurrentUser(user);
        saveToStorage(STORAGE_KEYS.CURRENT_USER, user);
        return true;
      }
    } else if (role === 'security') {
      const security = securities.find(s => s.username === username && s.password === password);
      if (security) {
        const user = {
          id: security.id,
          name: security.name,
          role: 'security' as UserRole,
          username: security.username
        };
        setCurrentUser(user);
        saveToStorage(STORAGE_KEYS.CURRENT_USER, user);
        return true;
      }
    } else if (role === 'warden') {
      // Import warden data
      import('../data/mockData').then(mockData => {
        if (mockData.warden.username === username && mockData.warden.password === password) {
          const user = {
            id: mockData.warden.id,
            name: mockData.warden.name,
            role: 'warden' as UserRole,
            username: mockData.warden.username
          };
          setCurrentUser(user);
          saveToStorage(STORAGE_KEYS.CURRENT_USER, user);
          return true;
        }
      });
      // Hardcoded for immediate response
      if (username === 'warden' && password === 'warden123') {
        const user = {
          id: 'war1',
          name: 'Dr. Rajendra Prasad',
          role: 'warden' as UserRole,
          username: 'warden'
        };
        setCurrentUser(user);
        saveToStorage(STORAGE_KEYS.CURRENT_USER, user);
        return true;
      }
    }
    
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  };

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    const updatedSettings = { ...settings, ...newSettings };
    setSettings(updatedSettings);
    saveToStorage(STORAGE_KEYS.SETTINGS, updatedSettings);
  };

  const updateRoom = (roomNumber: string, updates: Partial<Room>) => {
    const updatedRooms = rooms.map(room => 
      room.number === roomNumber ? { ...room, ...updates } : room
    );
    setRooms(updatedRooms);
    saveToStorage(STORAGE_KEYS.ROOMS, updatedRooms);
  };

  const addNightPass = (nightPass: Omit<NightPass, 'id' | 'submittedAt'>) => {
    const newNightPass: NightPass = {
      ...nightPass,
      id: `np${Date.now()}`,
      submittedAt: new Date().toISOString(),
      status: 'pending'
    };
    const updatedNightPasses = [...nightPasses, newNightPass];
    setNightPasses(updatedNightPasses);
    saveToStorage(STORAGE_KEYS.NIGHT_PASSES, updatedNightPasses);
  };

  const updateNightPass = (id: string, updates: Partial<NightPass>) => {
    const updatedNightPasses = nightPasses.map(np => 
      np.id === id ? { ...np, ...updates } : np
    );
    setNightPasses(updatedNightPasses);
    saveToStorage(STORAGE_KEYS.NIGHT_PASSES, updatedNightPasses);
  };

  const addKeyTransaction = (transaction: Omit<KeyTransaction, 'id' | 'timestamp'>) => {
    const newTransaction: KeyTransaction = {
      ...transaction,
      id: `kt${Date.now()}`,
      timestamp: new Date().toISOString()
    };
    const updatedTransactions = [...keyTransactions, newTransaction];
    setKeyTransactions(updatedTransactions);
    saveToStorage(STORAGE_KEYS.KEY_TRANSACTIONS, updatedTransactions);
  };

  const updateStudent = (id: string, updates: Partial<Student>) => {
    setStudents(prev => prev.map(student => 
      student.id === id ? { ...student, ...updates } : student
    ));
  };

  const addSecurity = (security: Omit<Security, 'id'>) => {
    const newSecurity: Security = {
      ...security,
      id: `sec${Date.now()}`
    };
    setSecurities(prev => [...prev, newSecurity]);
  };

  const removeSecurity = (id: string) => {
    setSecurities(prev => prev.filter(sec => sec.id !== id));
  };

  const value: AppContextType = {
    currentUser,
    login,
    logout,
    settings,
    updateSettings,
    rooms,
    updateRoom,
    nightPasses,
    addNightPass,
    updateNightPass,
    keyTransactions,
    addKeyTransaction,
    students,
    updateStudent,
    securities,
    addSecurity,
    removeSecurity,
    pendingKeyOperation,
    setPendingKeyOperation
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};