import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { ArrowLeft } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { toast } from 'sonner@2.0.3';

interface KeyGiveFormProps {
  onBack: () => void;
}

export const KeyGiveForm: React.FC<KeyGiveFormProps> = ({ onBack }) => {
  const { currentUser, addKeyTransaction, updateRoom, settings, setPendingKeyOperation } = useAppContext();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentDate = new Date();
  const formData = {
    name: currentUser?.name || '',
    registrationNumber: currentUser?.registrationNumber || '',
    date: currentDate.toISOString().split('T')[0],
    time: currentDate.toTimeString().slice(0, 5)
  };

  const translations = {
    English: {
      title: 'Giving Room Key',
      description: 'Fill out this form to return your room key',
      name: 'Name',
      regNumber: 'Registration Number',
      date: 'Date',
      time: 'Time',
      submit: 'Submit',
      back: 'Back',
      submitting: 'Submitting...'
    },
    'தமிழ்': {
      title: 'அறை சாவி கொடுத்தல்',
      description: 'உங்கள் அறை சாவியை திரும்ப கொடுக்க இந்த படிவத்தை நிரப்பவும்',
      name: 'பெயர்',
      regNumber: 'பதிவு எண்',
      date: 'தேதி',
      time: 'நேரம்',
      submit: 'சமர்பிக்க',
      back: 'பின்செல்',
      submitting: 'சமர்பிக்கிறது...'
    },
    'සිංහල': {
      title: 'කාමර යතුර ලබාදීම',
      description: 'ඔබේ කාමර යතුර ආපසු දීමට මෙම ආකෘතිය පුරවන්න',
      name: 'නම',
      regNumber: 'ලියාපදිංචි අංකය',
      date: 'දිනය',
      time: 'වේලාව',
      submit: 'ඉදිරිපත් කරන්න',
      back: 'ආපසු',
      submitting: 'ඉදිරිපත් කරමින්...'
    }
  };

  const t = translations[settings.language];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Add key transaction
      addKeyTransaction({
        studentId: currentUser!.id,
        roomNumber: currentUser!.roomNumber!,
        type: 'give',
        studentName: currentUser!.name,
        registrationNumber: currentUser!.registrationNumber!
      });

      // Update room status
      updateRoom(currentUser!.roomNumber!, {
        hasKey: false,
        keyHolderId: undefined,
        accessGranted: false
      });

      // Set pending operation for security dashboard
      setPendingKeyOperation({
        roomNumber: currentUser!.roomNumber!,
        type: 'give',
        studentId: currentUser!.id
      });

      // Show success message
      toast.success('Key returned successfully!', {
        description: `Room ${currentUser!.roomNumber!} key has been returned to security`,
        duration: 3000,
      });

      // Navigate back after short delay
      setTimeout(() => {
        onBack();
      }, 1000);
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-4">
      <div className="max-w-md mx-auto">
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
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">{t.name}</Label>
                <Input
                  id="name"
                  value={formData.name}
                  disabled
                  className="bg-muted"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="regNumber">{t.regNumber}</Label>
                <Input
                  id="regNumber"
                  value={formData.registrationNumber}
                  disabled
                  className="bg-muted"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="date">{t.date}</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  disabled
                  className="bg-muted"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="time">{t.time}</Label>
                <Input
                  id="time"
                  type="time"
                  value={formData.time}
                  disabled
                  className="bg-muted"
                />
              </div>

              <Button 
                type="submit" 
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? t.submitting : t.submit}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};