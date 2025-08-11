import React from 'react';
import { Transition } from '@headlessui/react';

interface NotificationProps {
  title: string;
  content: string;
  onClose: () => void;
  isVisible: boolean;
}

const Notification: React.FC<NotificationProps> = ({ title, content, onClose, isVisible }) => {
  return (
    <Transition
      show={isVisible}
      enter="transform ease-out duration-300 transition"
      enterFrom="translate-y-2 opacity-0"
      enterTo="translate-y-0 opacity-100"
      leave="transform ease-in duration-200 transition"
      leaveFrom="translate-y-0 opacity-100"
      leaveTo="translate-y-2 opacity-0"
    >
      <div className="fixed top-5 right-5 bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="p-4 border-b">
          <h3 className="text-lg font-medium">{title}</h3>
        </div>
        <div className="p-4">
          <p>{content}</p>
        </div>
        <div className="p-4 flex justify-end">
          <button onClick={onClose} className="text-blue-500 hover:underline">
            Close
          </button>
        </div>
      </div>
    </Transition>
  );
};

export default Notification;
