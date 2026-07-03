import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '../../utils/cn';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  side?: 'left' | 'right';
  className?: string;
}

export function Drawer({ isOpen, onClose, title, children, side = 'right', className }: DrawerProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) {
      document.addEventListener('keydown', handleKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const slideVariants: import('framer-motion').Variants = {
    hidden: { x: side === 'right' ? '100%' : '-100%' },
    visible: { x: 0, transition: { type: 'spring' as const, damping: 25, stiffness: 200 } },
    exit: { x: side === 'right' ? '100%' : '-100%', transition: { duration: 0.2 } },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex">
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            variants={slideVariants} initial="hidden" animate="visible" exit="exit"
            className={cn(
              'relative z-10 flex h-full w-full max-w-sm flex-col bg-white shadow-2xl dark:bg-secondary-900',
              side === 'left' ? 'mr-auto' : 'ml-auto',
              className
            )}
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between border-b border-secondary-200 px-6 py-4 dark:border-secondary-700">
              {title && <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">{title}</h2>}
              <button onClick={onClose} className="ml-auto rounded-lg p-1 text-secondary-400 transition hover:bg-secondary-100 dark:hover:bg-secondary-800" aria-label="Close drawer">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
