import { useMutation } from '@tanstack/react-query';
import { contactApi } from '../services/endpoints/contact';
import type { ContactForm } from '../types';
import { useNotificationStore } from '../store/notificationStore';

export function useContactForm() {
  const addNotification = useNotificationStore((state) => state.addNotification);
  return useMutation({
    mutationFn: (data: ContactForm) => contactApi.submit(data),
    onSuccess: (data) => {
      addNotification({ type: 'success', title: 'Message Sent!', message: data.message });
    },
    onError: () => {
      addNotification({ type: 'error', title: 'Error', message: 'Failed to send message. Please try again.' });
    },
  });
}

export function useNewsletterSubscribe() {
  const addNotification = useNotificationStore((state) => state.addNotification);
  return useMutation({
    mutationFn: (email: string) => contactApi.subscribeNewsletter(email),
    onSuccess: (data) => {
      addNotification({ type: 'success', title: 'Subscribed!', message: data.message });
    },
    onError: () => {
      addNotification({ type: 'error', title: 'Error', message: 'Failed to subscribe. Please try again.' });
    },
  });
}
