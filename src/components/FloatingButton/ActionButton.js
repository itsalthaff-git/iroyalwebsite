import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const ActionButton = ({ color, icon, isOpen, link }) => {
  const handleActionClick = () => {
    window.location.href = link;
  };

  return (
    <button
      onClick={handleActionClick}
      className={`h-14 w-14 rounded-full p-4 text-white transition-transform hover:scale-110 ${color}`}
      style={{ animation: `${isOpen ? 'fadeInUp' : 'fadeOutDown'} 0.3s` }}
    >
      <FontAwesomeIcon icon={icon} size="lg" />
    </button>
  );
};

export default ActionButton;
