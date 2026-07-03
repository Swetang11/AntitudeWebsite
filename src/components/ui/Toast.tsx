import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react';
import { useNotificationStore, type Notification } from '../../store/notificationStore';
import { cn } from '../../utils/cn';

const icons = {
  success: <CheckCircle className="h-5 w-5 text-green-500" />,
  error: <AlertCircle className="h-5 w-5 text-red-500" />,
  warning: <AlertTriangle className="h-5 w-5 text-yellow-500" />,
  info: <Info className="h-5 w-5 text-blue-500" />,
};

const colorMap = {
  success: 'border-l-green-500',
  error: 'border-l-red-500',
  warning: 'border-l-yellow-500',
  info: 'border-l-blue-500',
};

function ToastItem({ notification }: { notification: Notification }) {
  const removeNotification = useNotificationStore((state) => state.removeNotification);
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      className={cn(
        'flex items-start gap-3 rounded-lg border border-secondary-200 bg-white px-4 py-3 shadow-lg dark:border-secondary-700 dark:bg-secondary-800',
        'border-l-4 min-w-[300px] max-w-[400px]',
        colorMap[notification.type]
      )}
    >
      <span className="mt-0.5 shrink-0">{icons[notification.type]}</span>
      <div className="flex-1">
        <p className="text-sm font-semibold text-secondary-900 dark:text-white">{notification.title}</p>
        {notification.message && (
          <p className="mt-0.5 text-xs text-secondary-600 dark:text-secondary-400">{notification.message}</p>
        )}
      </div>
      <button
        onClick={() => removeNotification(notification.id)}
        className="ml-2 shrink-0 rounded p-0.5 text-secondary-400 transition hover:text-secondary-600"
        aria-label="Dismiss notification"
      >
        <X className="h-4 w-4" />
      </button>
    </motion.div>
  );
}

export function ToastContainer() {
  const notifications = useNotificationStore((state) => state.notifications);
  return (
    <div className="fixed bottom-4 right-4 z-[9999] flex flex-col gap-2" role="alert" aria-live="polite">
      <AnimatePresence mode="popLayout">
        {notifications.map((n) => <ToastItem key={n.id} notification={n} />)}
      </AnimatePresence>
    </div>
  );
}
