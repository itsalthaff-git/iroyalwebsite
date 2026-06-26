import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faPhone, faRobot } from '@fortawesome/free-solid-svg-icons';
import ActionButton from './ActionButton';
import clinicDetails from '@/data/clinic-details.json';
import './style.css';

const FloatingButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="fixed bottom-8 right-8 z-20 flex flex-col items-center space-y-4">
      {isOpen && (
        <>
          <ActionButton
            color="bg-green-500"
            icon={faWhatsapp}
            isOpen={isOpen}
            link={clinicDetails.actionButton.whatsApp}
          />
          <ActionButton
            color="bg-blue-500"
            icon={faPhone}
            isOpen={isOpen}
            link={`tel:${clinicDetails.actionButton.phone}`}
          />
        </>
      )}
      <button
        onClick={toggleOpen}
        className="h-16 w-16 transform rounded-full bg-blue-dark p-4 text-white shadow-xl transition-transform hover:scale-110"
        style={{ transition: 'transform 0.3s' }}
        aria-label="floating-button"
      >
        <FontAwesomeIcon icon={faRobot} size="xl" />
      </button>
    </div>
  );
};

export default FloatingButton;
