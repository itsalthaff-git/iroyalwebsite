import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const ContactDetail = ({ icon, title, children }) => {
  return (
    <div>
      <h2 className="font-primaryBold text-lg text-blue-dark">
        <FontAwesomeIcon icon={icon} size="sm" /> {title}
      </h2>
      <p className="text-blue-hover">{children}</p>
    </div>
  );
};

export default ContactDetail;
