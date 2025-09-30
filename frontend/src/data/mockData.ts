// Mock data for the hostel management system

export interface Student {
  id: string;
  name: string;
  registrationNumber: string;
  roomNumber: string;
  password: string;
  isActive: boolean;
  isApproved: boolean;
}

export interface Security {
  id: string;
  name: string;
  username: string;
  password: string;
  employeeNumber: string;
}

export interface Warden {
  id: string;
  name: string;
  username: string;
  password: string;
}

export interface Room {
  number: string;
  students: string[]; // student IDs
  hasKey: boolean; // true if key is with students, false if with security
  keyHolderId?: string; // student ID who has the key
  accessGranted: boolean; // security granted access for key operations
}

export interface NightPass {
  id: string;
  studentId: string;
  roomNumber: string;
  date: string;
  arrivalTime: string;
  dispatchTime: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
}

export interface KeyTransaction {
  id: string;
  studentId: string;
  roomNumber: string;
  type: 'receive' | 'give';
  timestamp: string;
  studentName: string;
  registrationNumber: string;
}

// Generate 50 students across different rooms
export const students: Student[] = [
  // Room A101 students
  { id: 's1', name: 'Arun Kumar', registrationNumber: 'CS2023001', roomNumber: 'A101', password: 'password123', isActive: true, isApproved: true },
  { id: 's2', name: 'Priya Sharma', registrationNumber: 'CS2023002', roomNumber: 'A101', password: 'password123', isActive: true, isApproved: true },
  { id: 's3', name: 'Rajesh Patel', registrationNumber: 'CS2023003', roomNumber: 'A101', password: 'password123', isActive: true, isApproved: true },
  { id: 's4', name: 'Sunita Reddy', registrationNumber: 'CS2023004', roomNumber: 'A101', password: 'password123', isActive: true, isApproved: true },
  
  // Room A102 students
  { id: 's5', name: 'Vikram Singh', registrationNumber: 'CS2023005', roomNumber: 'A102', password: 'password123', isActive: true, isApproved: true },
  { id: 's6', name: 'Meera Gupta', registrationNumber: 'CS2023006', roomNumber: 'A102', password: 'password123', isActive: true, isApproved: true },
  { id: 's7', name: 'Kiran Kumar', registrationNumber: 'CS2023007', roomNumber: 'A102', password: 'password123', isActive: true, isApproved: true },
  { id: 's8', name: 'Anita Joshi', registrationNumber: 'CS2023008', roomNumber: 'A102', password: 'password123', isActive: true, isApproved: false },
  
  // Room A103 students
  { id: 's9', name: 'Rohit Mehta', registrationNumber: 'CS2023009', roomNumber: 'A103', password: 'password123', isActive: true, isApproved: true },
  { id: 's10', name: 'Kavya Iyer', registrationNumber: 'CS2023010', roomNumber: 'A103', password: 'password123', isActive: true, isApproved: true },
  { id: 's11', name: 'Amit Verma', registrationNumber: 'CS2023011', roomNumber: 'A103', password: 'password123', isActive: true, isApproved: true },
  { id: 's12', name: 'Sneha Nair', registrationNumber: 'CS2023012', roomNumber: 'A103', password: 'password123', isActive: true, isApproved: true },
  
  // Room A104 students
  { id: 's13', name: 'Deepak Rao', registrationNumber: 'CS2023013', roomNumber: 'A104', password: 'password123', isActive: true, isApproved: true },
  { id: 's14', name: 'Pooja Bansal', registrationNumber: 'CS2023014', roomNumber: 'A104', password: 'password123', isActive: true, isApproved: true },
  { id: 's15', name: 'Sanjay Desai', registrationNumber: 'CS2023015', roomNumber: 'A104', password: 'password123', isActive: true, isApproved: true },
  { id: 's16', name: 'Ritu Agarwal', registrationNumber: 'CS2023016', roomNumber: 'A104', password: 'password123', isActive: true, isApproved: false },
  
  // Room A105 students
  { id: 's17', name: 'Manish Jain', registrationNumber: 'CS2023017', roomNumber: 'A105', password: 'password123', isActive: true, isApproved: true },
  { id: 's18', name: 'Divya Kapoor', registrationNumber: 'CS2023018', roomNumber: 'A105', password: 'password123', isActive: true, isApproved: true },
  { id: 's19', name: 'Nitin Saxena', registrationNumber: 'CS2023019', roomNumber: 'A105', password: 'password123', isActive: true, isApproved: true },
  { id: 's20', name: 'Preeti Malhotra', registrationNumber: 'CS2023020', roomNumber: 'A105', password: 'password123', isActive: true, isApproved: true },
  
  // Room B201 students
  { id: 's21', name: 'Gautam Pillai', registrationNumber: 'EC2023001', roomNumber: 'B201', password: 'password123', isActive: true, isApproved: true },
  { id: 's22', name: 'Shruti Bhatt', registrationNumber: 'EC2023002', roomNumber: 'B201', password: 'password123', isActive: true, isApproved: true },
  { id: 's23', name: 'Harish Chand', registrationNumber: 'EC2023003', roomNumber: 'B201', password: 'password123', isActive: true, isApproved: true },
  { id: 's24', name: 'Nisha Tiwari', registrationNumber: 'EC2023004', roomNumber: 'B201', password: 'password123', isActive: true, isApproved: true },
  
  // Room B202 students
  { id: 's25', name: 'Suresh Yadav', registrationNumber: 'EC2023005', roomNumber: 'B202', password: 'password123', isActive: true, isApproved: true },
  { id: 's26', name: 'Geeta Mishra', registrationNumber: 'EC2023006', roomNumber: 'B202', password: 'password123', isActive: true, isApproved: true },
  { id: 's27', name: 'Rakesh Kumar', registrationNumber: 'EC2023007', roomNumber: 'B202', password: 'password123', isActive: true, isApproved: true },
  { id: 's28', name: 'Vandana Singh', registrationNumber: 'EC2023008', roomNumber: 'B202', password: 'password123', isActive: true, isApproved: true },
  
  // Room B203 students
  { id: 's29', name: 'Manoj Pandey', registrationNumber: 'EC2023009', roomNumber: 'B203', password: 'password123', isActive: true, isApproved: true },
  { id: 's30', name: 'Sonali Jha', registrationNumber: 'EC2023010', roomNumber: 'B203', password: 'password123', isActive: true, isApproved: true },
  { id: 's31', name: 'Ajay Dubey', registrationNumber: 'EC2023011', roomNumber: 'B203', password: 'password123', isActive: true, isApproved: true },
  { id: 's32', name: 'Rashmi Sinha', registrationNumber: 'EC2023012', roomNumber: 'B203', password: 'password123', isActive: true, isApproved: true },
  
  // Room B204 students
  { id: 's33', name: 'Vinod Chawla', registrationNumber: 'ME2023001', roomNumber: 'B204', password: 'password123', isActive: true, isApproved: true },
  { id: 's34', name: 'Sonia Arora', registrationNumber: 'ME2023002', roomNumber: 'B204', password: 'password123', isActive: true, isApproved: true },
  { id: 's35', name: 'Pramod Goel', registrationNumber: 'ME2023003', roomNumber: 'B204', password: 'password123', isActive: true, isApproved: true },
  { id: 's36', name: 'Rekha Bhardwaj', registrationNumber: 'ME2023004', roomNumber: 'B204', password: 'password123', isActive: true, isApproved: true },
  
  // Room B205 students
  { id: 's37', name: 'Naveen Chopra', registrationNumber: 'ME2023005', roomNumber: 'B205', password: 'password123', isActive: true, isApproved: true },
  { id: 's38', name: 'Usha Bhatia', registrationNumber: 'ME2023006', roomNumber: 'B205', password: 'password123', isActive: true, isApproved: true },
  { id: 's39', name: 'Ramesh Khanna', registrationNumber: 'ME2023007', roomNumber: 'B205', password: 'password123', isActive: true, isApproved: true },
  { id: 's40', name: 'Neetu Sharma', registrationNumber: 'ME2023008', roomNumber: 'B205', password: 'password123', isActive: true, isApproved: true },
  
  // Room C301 students
  { id: 's41', name: 'Sunil Aggarwal', registrationNumber: 'CE2023001', roomNumber: 'C301', password: 'password123', isActive: true, isApproved: true },
  { id: 's42', name: 'Mamta Goyal', registrationNumber: 'CE2023002', roomNumber: 'C301', password: 'password123', isActive: true, isApproved: true },
  { id: 's43', name: 'Ashok Jindal', registrationNumber: 'CE2023003', roomNumber: 'C301', password: 'password123', isActive: true, isApproved: true },
  { id: 's44', name: 'Seema Mittal', registrationNumber: 'CE2023004', roomNumber: 'C301', password: 'password123', isActive: true, isApproved: true },
  
  // Room C302 students
  { id: 's45', name: 'Yogesh Bansal', registrationNumber: 'CE2023005', roomNumber: 'C302', password: 'password123', isActive: true, isApproved: true },
  { id: 's46', name: 'Shilpa Garg', registrationNumber: 'CE2023006', roomNumber: 'C302', password: 'password123', isActive: true, isApproved: true },
  { id: 's47', name: 'Ravi Khurana', registrationNumber: 'CE2023007', roomNumber: 'C302', password: 'password123', isActive: true, isApproved: true },
  { id: 's48', name: 'Sunita Sethi', registrationNumber: 'CE2023008', roomNumber: 'C302', password: 'password123', isActive: true, isApproved: false },
  
  // Room C303 students (only 2 for testing)
  { id: 's49', name: 'Dinesh Modi', registrationNumber: 'IT2023001', roomNumber: 'C303', password: 'password123', isActive: true, isApproved: true },
  { id: 's50', name: 'Lata Saxena', registrationNumber: 'IT2023002', roomNumber: 'C303', password: 'password123', isActive: true, isApproved: true },
];

export const securities: Security[] = [
  { id: 'sec1', name: 'Ramesh Kumar', username: 'security1', password: 'sec123', employeeNumber: 'SEC001' },
  { id: 'sec2', name: 'Suresh Babu', username: 'security2', password: 'sec123', employeeNumber: 'SEC002' },
];

export const warden: Warden = {
  id: 'war1',
  name: 'Dr. Rajendra Prasad',
  username: 'warden',
  password: 'warden123'
};

export const rooms: Room[] = [
  { number: 'A101', students: ['s1', 's2', 's3', 's4'], hasKey: false, accessGranted: false },
  { number: 'A102', students: ['s5', 's6', 's7', 's8'], hasKey: true, keyHolderId: 's5', accessGranted: false },
  { number: 'A103', students: ['s9', 's10', 's11', 's12'], hasKey: false, accessGranted: false },
  { number: 'A104', students: ['s13', 's14', 's15', 's16'], hasKey: true, keyHolderId: 's13', accessGranted: false },
  { number: 'A105', students: ['s17', 's18', 's19', 's20'], hasKey: false, accessGranted: false },
  { number: 'B201', students: ['s21', 's22', 's23', 's24'], hasKey: true, keyHolderId: 's21', accessGranted: false },
  { number: 'B202', students: ['s25', 's26', 's27', 's28'], hasKey: false, accessGranted: false },
  { number: 'B203', students: ['s29', 's30', 's31', 's32'], hasKey: true, keyHolderId: 's29', accessGranted: false },
  { number: 'B204', students: ['s33', 's34', 's35', 's36'], hasKey: false, accessGranted: false },
  { number: 'B205', students: ['s37', 's38', 's39', 's40'], hasKey: true, keyHolderId: 's37', accessGranted: false },
  { number: 'C301', students: ['s41', 's42', 's43', 's44'], hasKey: false, accessGranted: false },
  { number: 'C302', students: ['s45', 's46', 's47', 's48'], hasKey: true, keyHolderId: 's45', accessGranted: false },
  { number: 'C303', students: ['s49', 's50'], hasKey: false, accessGranted: false },
];

export const nightPasses: NightPass[] = [
  {
    id: 'np1',
    studentId: 's1',
    roomNumber: 'A101',
    date: '2024-01-15',
    arrivalTime: '22:30',
    dispatchTime: '18:00',
    reason: 'Family emergency',
    status: 'pending',
    submittedAt: '2024-01-14T10:30:00'
  },
  {
    id: 'np2',
    studentId: 's21',
    roomNumber: 'B201',
    date: '2024-01-16',
    arrivalTime: '23:00',
    dispatchTime: '19:00',
    reason: 'Medical appointment',
    status: 'pending',
    submittedAt: '2024-01-15T14:20:00'
  },
];

export const keyTransactions: KeyTransaction[] = [
  {
    id: 'kt1',
    studentId: 's5',
    roomNumber: 'A102',
    type: 'receive',
    timestamp: '2024-01-14T10:30:00',
    studentName: 'Vikram Singh',
    registrationNumber: 'CS2023005'
  },
];

// Helper functions
export const getStudentByRegistrationNumber = (regNumber: string): Student | undefined => {
  return students.find(s => s.registrationNumber === regNumber);
};

export const getStudentsByRoom = (roomNumber: string): Student[] => {
  return students.filter(s => s.roomNumber === roomNumber);
};

export const getRoomByNumber = (roomNumber: string): Room | undefined => {
  return rooms.find(r => r.number === roomNumber);
};

export const getSecurityByUsername = (username: string): Security | undefined => {
  return securities.find(s => s.username === username);
};

export const getWardenByUsername = (username: string): Warden | undefined => {
  return username === warden.username ? warden : undefined;
};

export const getPendingNightPasses = (): NightPass[] => {
  return nightPasses.filter(np => np.status === 'pending');
};

export const getNightPassesByRoom = (roomNumber: string): NightPass[] => {
  return nightPasses.filter(np => np.roomNumber === roomNumber);
};