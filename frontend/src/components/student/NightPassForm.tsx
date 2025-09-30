import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { ArrowLeft } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { toast } from 'sonner@2.0.3';

interface NightPassFormProps {
  onBack: () => void;
}

export const NightPassForm: React.FC<NightPassFormProps> = ({ onBack }) => {
  const { currentUser, addNightPass, settings } = useAppContext();
  const [formData, setFormData] = useState({
    date: '',
    arrivalTime: '',
    dispatchTime: '',
    reason: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const translations = {
    English: {
      title: 'Night Pass Request',
      description: 'Request permission to stay out late',
      studentName: 'Student Name',
      regNumber: 'Registration Number',
      roomNumber: 'Room Number',
      date: 'Date',
      arrivalTime: 'Arrival Time',
      dispatchTime: 'Dispatch Time',
      reason: 'Reason',
      submit: 'Submit Request',
      back: 'Back',
      submitting: 'Submitting...',
      submitted: 'Request Submitted Successfully!',
      submittedDesc: 'Your night pass request has been sent to the warden for approval.'
    },
    'தமிழ்': {
      title: 'இரவு பாஸ் கோரிக்கை',
      description: 'தாமதமாக வெளியே இருக்க அனுமதி கோருங்கள்',
      studentName: 'மாணவர் பெயர்',
      regNumber: 'பதிவு எண்',
      roomNumber: 'அறை எண்',
      date: 'தேதி',
      arrivalTime: 'வருகை நேரம்',
      dispatchTime: 'புறப்பாடு நேரம்',
      reason: 'காரணம்',
      submit: 'கோரிக்கை சமர்பிக்க',
      back: 'பின்செல்',
      submitting: 'சமர்பிக்கிறது...',
      submitted: 'கோரிக்கை வெற்றிகரமாக சமர்பிக்கப்பட்டது!',
      submittedDesc: 'உங்கள் இரவு பாஸ் கோரிக்கை ஒப்புதலுக்காக வார்டனுக்கு அனுப்பப்பட்டுள்ளது.'
    },
    'සිංහල': {
      title: 'රාත්‍රී පාස් ඉල්ලීම',
      description: 'ප්‍රමාද වී පිටත සිටීමට අවසර ඉල්ලන්න',
      studentName: 'ශිෂ්‍ය නම',
      regNumber: 'ලියාපදිංචි අංකය',
      roomNumber: 'කාමර අංකය',
      date: 'දිනය',
      arrivalTime: 'පැමිණීමේ වේලාව',
      dispatchTime: 'යැවීමේ වේලාව',
      reason: 'හේතුව',
      submit: 'ඉල්ලීම ඉදිරිපත් කරන්න',
      back: 'ආපසු',
      submitting: 'ඉදිරිපත් කරමින්...',
      submitted: 'ඉල්ලීම සාර්ථකව ඉදිරිපත් කරන ලදී!',
      submittedDesc: 'ඔබේ රාත්‍රී පාස් ඉල්ලීම අනුමැතිය සඳහා වාර්ඩන් වෙත යවා ඇත.'
    }
  };

  const t = translations[settings.language];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      addNightPass({
        studentId: currentUser!.id,
        roomNumber: currentUser!.roomNumber!,
        ...formData,
        status: 'pending'
      });

      // Show success toast
      toast.success('Night pass request submitted!', {
        description: 'Your request has been sent to the warden for approval',
        duration: 4000,
      });

      setIsSubmitted(true);
      
      // Auto-navigate back after showing success message
      setTimeout(() => {
        onBack();
      }, 3000);
    } catch (error) {
      console.error('Error submitting night pass request:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="p-4">
        <div className="max-w-md mx-auto">
          <Card className="bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800">
            <CardHeader className="text-center">
              <CardTitle className="text-green-800 dark:text-green-200">{t.submitted}</CardTitle>
              <CardDescription className="text-green-700 dark:text-green-300">
                {t.submittedDesc}
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button onClick={onBack} className="mt-4">
                {t.back}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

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
                <Label htmlFor="studentName">{t.studentName}</Label>
                <Input
                  id="studentName"
                  value={currentUser?.name || ''}
                  disabled
                  className="bg-muted"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="regNumber">{t.regNumber}</Label>
                <Input
                  id="regNumber"
                  value={currentUser?.registrationNumber || ''}
                  disabled
                  className="bg-muted"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="roomNumber">{t.roomNumber}</Label>
                <Input
                  id="roomNumber"
                  value={currentUser?.roomNumber || ''}
                  disabled
                  className="bg-muted"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="date">{t.date}</Label>
                <Input
                  id="date"
                  name="date"
                  type="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="arrivalTime">{t.arrivalTime}</Label>
                <Input
                  id="arrivalTime"
                  name="arrivalTime"
                  type="time"
                  value={formData.arrivalTime}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dispatchTime">{t.dispatchTime}</Label>
                <Input
                  id="dispatchTime"
                  name="dispatchTime"
                  type="time"
                  value={formData.dispatchTime}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="reason">{t.reason}</Label>
                <Textarea
                  id="reason"
                  name="reason"
                  value={formData.reason}
                  onChange={handleInputChange}
                  placeholder="Enter the reason for night pass..."
                  required
                  className="min-h-20"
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