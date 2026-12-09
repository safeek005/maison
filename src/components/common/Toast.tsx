import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useUI } from '../../context/UIContext';

export const Toast: React.FC = () => {
  const { toastMessage } = useUI();

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 bg-[#171717] text-[#F5F3EE] px-6 py-3 text-xs uppercase tracking-[0.18em] border border-white/15 shadow-lg whitespace-nowrap max-w-[90vw] truncate"
        >
          {toastMessage}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
