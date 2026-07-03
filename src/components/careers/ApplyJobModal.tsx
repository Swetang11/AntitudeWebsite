import { useState } from 'react';
import { Dialog } from '../ui/Dialog';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Button } from '../ui/Button';
import { FileUploadZone } from '../ui/FileUploadZone';
import { useNotificationStore } from '../../store/notificationStore';

interface ApplyJobModalProps {
  isOpen: boolean;
  onClose: () => void;
  jobTitle: string;
}

export function ApplyJobModal({ isOpen, onClose, jobTitle }: ApplyJobModalProps) {
  const { addNotification } = useNotificationStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    linkedin: '',
    experience: '',
    resume: '',
    coverLetter: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      addNotification({
        type: 'success',
        title: 'Application Submitted',
        message: `Your application for ${jobTitle} has been successfully submitted!`,
      });
      onClose();
    }, 1500);
  };

  const set = (field: keyof typeof form, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Apply Online"
      description={`Submit your application for the ${jobTitle} position.`}
      size="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Input 
            label="Full Name" 
            value={form.name} 
            onChange={(e) => set('name', e.target.value)} 
            required 
          />
          <Input 
            label="Email Address" 
            type="email" 
            value={form.email} 
            onChange={(e) => set('email', e.target.value)} 
            required 
          />
          <Input 
            label="Phone Number" 
            type="tel" 
            value={form.phone} 
            onChange={(e) => set('phone', e.target.value)} 
            required 
          />
          <Input 
            label="LinkedIn URL" 
            type="url" 
            value={form.linkedin} 
            onChange={(e) => set('linkedin', e.target.value)} 
          />
        </div>

        <Textarea
          label="Experience Summary"
          value={form.experience}
          onChange={(e) => set('experience', e.target.value)}
          rows={3}
          required
          helperText="Briefly describe your relevant experience."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 pt-2">
          <FileUploadZone
            label="Resume Upload"
            accept=".pdf,.doc,.docx"
            type="document"
            value={form.resume}
            onChange={(url) => set('resume', url)}
            helperText="Upload your resume (PDF, DOCX)"
          />
          <FileUploadZone
            label="Cover Letter"
            accept=".pdf,.doc,.docx"
            type="document"
            value={form.coverLetter}
            onChange={(url) => set('coverLetter', url)}
            helperText="Upload your cover letter (Optional)"
          />
        </div>

        <div className="flex justify-end gap-3 pt-6 border-t border-secondary-200 dark:border-secondary-800">
          <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" isLoading={isSubmitting}>
            Submit Application
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
