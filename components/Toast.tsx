import React, { useEffect } from 'react';
import type { ToastMessage } from '../types';
import { CheckCircle, AlertTriangle, InfoIcon, CloseIcon } from './icons/Icons';

const ICONS: { [key in ToastMessage['type']]: React.ReactNode } = {
  success: <CheckCircle className="w-6 h-6 text-green-500" />,
  error: <AlertTriangle className="w-6 h-6 text-red-500" />,
  info: <InfoIcon className="w-6 h-6 text-blue-500" />,
  confirmation: <AlertTriangle className="w-6 h-6 text-yellow-500" />,
};

const Toast: React.FC<{ toast: ToastMessage; removeToast: (id: string) => void }> = ({ toast, removeToast }) => {
  useEffect(() => {
    if (toast.type !== 'confirmation') {
      const timer = setTimeout(() => {
        removeToast(toast.id);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [toast, removeToast]);

  const handleConfirm = () => {
    toast.onConfirm?.();
    removeToast(toast.id);
  };

  return (
    <div
      className="bg-white shadow-lg rounded-lg pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden mb-4 animate-fade-in"
      style={{ minWidth: '350px' }}
    >
      <div className="p-4">
        <div className="flex items-start">
          <div className="flex-shrink-0">{ICONS[toast.type]}</div>
          <div className="ml-3 w-0 flex-1 pt-0.5">
            <p className="text-sm font-medium text-gray-900">{toast.message}</p>
            {toast.type === 'confirmation' && (
              <div className="mt-3 flex gap-2">
                <button
                  onClick={handleConfirm}
                  className="bg-primary text-secondary text-sm font-semibold px-3 py-1 rounded-md hover:bg-yellow-400"
                >
                  Confirm
                </button>
                <button
                  onClick={() => removeToast(toast.id)}
                  className="bg-gray-200 text-gray-800 text-sm font-semibold px-3 py-1 rounded-md hover:bg-gray-300"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
          <div className="ml-4 flex-shrink-0 flex">
            <button onClick={() => removeToast(toast.id)} className="inline-flex text-gray-400 hover:text-gray-500">
              <span className="sr-only">Close</span>
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ToastContainer: React.FC<{ toasts: ToastMessage[]; removeToast: (id: string) => void }> = ({ toasts, removeToast }) => {
  return (
    <div className="fixed inset-0 flex items-end justify-end px-4 py-6 pointer-events-none sm:p-6 z-50">
      <div className="w-full max-w-sm">
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} removeToast={removeToast} />
        ))}
      </div>
    </div>
  );
};

export default ToastContainer;