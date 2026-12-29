import React, { useEffect } from 'react';
import { FaCheckCircle, FaExclamationCircle, FaTimes } from 'react-icons/fa';

const VARIANTS = {
  success: {
    border: 'border-emerald-200',
    iconBg: 'bg-emerald-600',
    Icon: FaCheckCircle,
  },
  error: {
    border: 'border-[#A6321E]/30',
    iconBg: 'bg-[#A6321E]',
    Icon: FaExclamationCircle,
  },
};

const Toast = ({ message, onClose, duration = 3000, type = 'success' }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const variant = VARIANTS[type] || VARIANTS.success;
  const Icon = variant.Icon;

  return (
    <div className="fixed top-20 left-2 right-2 sm:left-auto sm:right-4 z-[100] w-[calc(100vw-1rem)] sm:w-96 max-w-[calc(100vw-1rem)] animate-[slideIn_0.3s_ease-out]">
      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
      <div className={`w-full min-w-0 bg-white shadow-2xl p-3 sm:p-4 flex items-center gap-2 sm:gap-3 border ${variant.border}`}>
        <div className={`w-10 h-10 ${variant.iconBg} flex items-center justify-center flex-shrink-0`}>
          <Icon className="text-white text-xl" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="break-words text-[#1A2233] font-semibold text-sm">{message}</p>
        </div>
        <button
          onClick={onClose}
          aria-label="Dismiss notification"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center text-slate-400 hover:text-[#1A2233] transition-colors duration-200 cursor-pointer"
        >
          <FaTimes />
        </button>
      </div>
    </div>
  );
};

export default Toast;
