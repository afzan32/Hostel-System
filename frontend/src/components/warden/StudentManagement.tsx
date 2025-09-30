import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { ArrowLeft, Search } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';

interface StudentManagementProps {
  onBack: () => void;
}

export const StudentManagement: React.FC<StudentManagementProps> = ({ onBack }) => {
  const { students, updateStudent, settings } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');

  const translations = {
    English: {
      title: 'Student Management',
      description: 'Manage student registrations and approvals',
      search: 'Search students...',
      name: 'Name',
      regNumber: 'Registration Number',
      roomNumber: 'Room Number',
      status: 'Status',
      action: 'Action',
      activate: 'Activate',
      cancel: 'Cancel',
      approved: 'Approved',
      pending: 'Pending Approval',
      cancelled: 'Cancelled',
      back: 'Back'
    },
    'தமிழ்': {
      title: 'மாணவர் மேலாண்மை',
      description: 'மாணவர் பதிவுகள் மற்றும் ஒப்புதல்களை நிர்வகிக்கவும்',
      search: 'மாணவர்களைத் தேடுங்கள்...',
      name: 'பெயர்',
      regNumber: 'பதிவு எண்',
      roomNumber: 'அறை எண்',
      status: 'நிலை',
      action: 'நடவடிக்கை',
      activate: 'செயல்படுத்து',
      cancel: 'ரத்து',
      approved: 'ஒப்புதல் அளிக்கப்பட்டது',
      pending: 'ஒப்புதல் நிலுவையில்',
      cancelled: 'ரத்து செய்யப்பட்டது',
      back: 'பின்செல்'
    },
    'සිංහල': {
      title: 'ශිෂ්‍ය කළමනාකරණය',
      description: 'ශිෂ්‍ය ලියාපදිංචිකරණ සහ අනුමැතිය කළමනාකරණය කරන්න',
      search: 'ශිෂ්‍යයන් සොයන්න...',
      name: 'නම',
      regNumber: 'ලියාපදිංචි අංකය',
      roomNumber: 'කාමර අංකය',
      status: 'තත්ත්වය',
      action: 'ක්‍රියාමාර්ගය',
      activate: 'සක්‍රිය කරන්න',
      cancel: 'අවලංගු කරන්න',
      approved: 'අනුමත කරන ලදී',
      pending: 'අනුමැතිය සඳහා පොරොත්තුවෙන්',
      cancelled: 'අවලංගු කරන ලදී',
      back: 'ආපසු'
    }
  };

  const t = translations[settings.language];

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.registrationNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.roomNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleActivate = (studentId: string) => {
    updateStudent(studentId, { isApproved: true });
  };

  const handleCancel = (studentId: string) => {
    updateStudent(studentId, { isActive: false, isApproved: false });
  };

  const getStatusBadge = (student: any) => {
    if (!student.isActive) {
      return <Badge variant="destructive">{t.cancelled}</Badge>;
    }
    if (student.isApproved) {
      return <Badge variant="default" className="bg-green-600">{t.approved}</Badge>;
    }
    return <Badge variant="secondary">{t.pending}</Badge>;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="max-w-6xl mx-auto">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t.back}
        </Button>

        <Card>
          <CardHeader>
            <CardTitle>{t.title}</CardTitle>
            <CardDescription>{t.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Search Bar */}
            <div className="flex items-center space-x-2">
              <div className="relative flex-1">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder={t.search}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>

            {/* Students Table */}
            <div className="border rounded-lg">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t.name}</TableHead>
                    <TableHead>{t.regNumber}</TableHead>
                    <TableHead>{t.roomNumber}</TableHead>
                    <TableHead>{t.status}</TableHead>
                    <TableHead>{t.action}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStudents.map((student) => (
                    <TableRow key={student.id}>
                      <TableCell>{student.name}</TableCell>
                      <TableCell>{student.registrationNumber}</TableCell>
                      <TableCell>{student.roomNumber}</TableCell>
                      <TableCell>{getStatusBadge(student)}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          {!student.isApproved && student.isActive && (
                            <Button
                              size="sm"
                              onClick={() => handleActivate(student.id)}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              {t.activate}
                            </Button>
                          )}
                          {student.isActive && (
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleCancel(student.id)}
                            >
                              {t.cancel}
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {filteredStudents.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                No students found matching your search.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};