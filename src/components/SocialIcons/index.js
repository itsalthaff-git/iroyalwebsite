import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faFacebook,
  faTwitter,
  faInstagram,
} from '@fortawesome/free-brands-svg-icons';
import clinic from '@/data/clinic-details.json';

const SocialIcons = ({ isDark }) => {
  const linkClasses = isDark
    ? 'text-blue-dark hover:text-blue-hover'
    : 'text-blue-light hover:text-white';

  return (
    <div className="flex justify-center space-x-4">
      <a href={clinic.socialLinks.facebook} className={linkClasses}>
        <FontAwesomeIcon icon={faFacebook} />
      </a>
      <a href={clinic.socialLinks.twitter} className={linkClasses}>
        <FontAwesomeIcon icon={faTwitter} />
      </a>
      <a href={clinic.socialLinks.instagram} className={linkClasses}>
        <FontAwesomeIcon icon={faInstagram} />
      </a>
    </div>
  );
};

export default SocialIcons;
