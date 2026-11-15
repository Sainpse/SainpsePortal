import React from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import JoinInstituteFlow from './JoinInstituteFlow';
import { ApplicationsPausedCard } from './ApplicationsPausedCard';
import {
  INSTITUTE_APPLICATIONS_OPEN,
  type MembershipTierId,
} from '@/data/membershipTiers';

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTier?: MembershipTierId | '';
  forceOpenFlow?: boolean;
}

const JoinModal = ({
  isOpen,
  onClose,
  initialTier = '',
  forceOpenFlow = false,
}: JoinModalProps) => {
  const dialogRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLElement | null>(null);
  const showFlow = forceOpenFlow || INSTITUTE_APPLICATIONS_OPEN;

  React.useEffect(() => {
    if (isOpen) {
      triggerRef.current = document.activeElement as HTMLElement;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const frame = requestAnimationFrame(() =>
        dialogRef.current?.querySelector<HTMLElement>('button, input, select, textarea, [tabindex="0"]')?.focus()
      );
      return () => {
        cancelAnimationFrame(frame);
        document.body.style.overflow = previousOverflow;
        triggerRef.current?.focus();
      };
    }
  }, [isOpen]);

  React.useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex="0"]'
        )
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const modalMarkup = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="application-backdrop"
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="application-title"
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className={`application-modal ${showFlow ? 'application-modal--wide' : 'application-modal--paused'}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="application-modal__close"
              aria-label="Close application"
            >
              <X className="w-6 h-6" />
            </button>

            {showFlow ? (
              <JoinInstituteFlow mode="modal" onClose={onClose} initialTier={initialTier} />
            ) : (
              <ApplicationsPausedCard onClose={onClose} />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') {
    return modalMarkup;
  }

  return createPortal(modalMarkup, document.body);
};

export default JoinModal;
