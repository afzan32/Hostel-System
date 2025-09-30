import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';

interface SecurityManagementProps {
  onBack: () => void;
}

export const SecurityManagement: React.FC<SecurityManagementProps> = ({ onBack }) => {
  const { securities, addSecurity, removeSecurity, settings } = useAppContext();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newSecurity, setNewSecurity] = useState({
    name: '',
    username: '',
    password: '',
    employeeNumber: ''
  });

  const translations = {
    English: {
      title: 'Security Management',
      description: 'Manage hostel security personnel',
      addSecurity: 'Add Security',
      name: 'Name',
      username: 'Username',
      employeeNumber: 'Employee Number',
      action: 'Action',
      remove: 'Remove',
      addNewSecurity: 'Add New Security',
      password: 'Password',
      add: 'Add',
      cancel: 'Cancel',
      back: 'Back'
    },
    'தமிழ்': {
      title: 'பாதுகாப்பு மேலாண்மை',
      description: 'விடுதி பாதுகாப்பு ஊழியர்களை நிர்வகிக்கவும்',
      addSecurity: 'பாதுகாப்பு சேர்க்க',
      name: 'பெயர்',
      username: 'பயனர்பெயர்',
      employeeNumber: 'ஊழியர் எண்',
      action: 'நடவடிக்கை',
      remove: 'அகற்று',
      addNewSecurity: 'புதிய பாதுகாப்பு சேர்க்க',
      password: 'கடவுச்சொல்',
      add: 'சேர்க்க',
      cancel: 'ரத்து',
      back: 'பின்செல்'
    },
    'සිංහල': {
      title: 'ආරක්ෂක කළමනාකරණය',
      description: 'නේවාසික ආරක්ෂක කාර්ය මණ්ඩලය කළමනාකරණය කරන්න',
      addSecurity: 'ආරක්ෂකයා එකතු කරන්න',
      name: 'නම',
      username: 'පරිශීලක නාමය',
      employeeNumber: 'සේවක අංකය',
      action: 'ක්‍රියාමාර්ගය',
      remove: 'ඉවත් කරන්න',
      addNewSecurity: 'නව ආරක්ෂකයා එකතු කරන්න',
      password: 'මුර පදය',
      add: 'එකතු කරන්න',
      cancel: 'අවලංගු කරන්න',
      back: 'ආපසු'
    }
  };

  const t = translations[settings.language];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewSecurity(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleAddSecurity = (e: React.FormEvent) => {
    e.preventDefault();
    addSecurity(newSecurity);
    setNewSecurity({
      name: '',
      username: '',
      password: '',
      employeeNumber: ''
    });
    setIsAddDialogOpen(false);
  };

  const handleRemoveSecurity = (securityId: string) => {
    removeSecurity(securityId);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="max-w-4xl mx-auto">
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
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>{t.title}</CardTitle>
                <CardDescription>{t.description}</CardDescription>
              </div>
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    {t.addSecurity}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{t.addNewSecurity}</DialogTitle>
                    <DialogDescription>
                      Add a new security personnel to the system.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleAddSecurity} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">{t.name}</Label>
                      <Input
                        id="name"
                        name="name"
                        value={newSecurity.name}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="username">{t.username}</Label>
                      <Input
                        id="username"
                        name="username"
                        value={newSecurity.username}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">{t.password}</Label>
                      <Input
                        id="password"
                        name="password"
                        type="password"
                        value={newSecurity.password}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="employeeNumber">{t.employeeNumber}</Label>
                      <Input
                        id="employeeNumber"
                        name="employeeNumber"
                        value={newSecurity.employeeNumber}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                        {t.cancel}
                      </Button>
                      <Button type="submit">
                        {t.add}
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            {/* Securities Table */}
            <div className="border rounded-lg">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t.name}</TableHead>
                    <TableHead>{t.username}</TableHead>
                    <TableHead>{t.employeeNumber}</TableHead>
                    <TableHead>{t.action}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {securities.map((security) => (
                    <TableRow key={security.id}>
                      <TableCell>{security.name}</TableCell>
                      <TableCell>{security.username}</TableCell>
                      <TableCell>{security.employeeNumber}</TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleRemoveSecurity(security.id)}
                        >
                          <Trash2 className="w-4 h-4 mr-1" />
                          {t.remove}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {securities.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                No security personnel added yet.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};