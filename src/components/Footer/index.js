import React from 'react';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons';
import clinic from '@/data/clinic-details.json';

const FooterInfo = ({ title, details }) => (
  <div className="mb-6">
    <h2 className="font-primaryBold text-lg">{title}</h2>
    {Array.isArray(details) ? (
      details.map((detail, index) => <p key={index}>{detail}</p>)
    ) : (
      <p>{details}</p>
    )}
  </div>
);

const SocialIcon = ({ href, icon }) => (
  <a href={href} className="text-blue-dark hover:text-blue-hover">
    <FontAwesomeIcon icon={icon} />
  </a>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray text-blue-dark">
      <div className="flex flex-col items-center justify-between md:flex-row">
        <div className="mb-2 w-full text-center md:w-1/2 lg:w-1/2 xl:w-1/2">
          <Image
            src="/assets/images/IRA-Logo.png"
            alt="logo"
            width={150}
            height={120}
            className="mx-auto justify-center py-5"
            priority
          />
          <FooterInfo
            title="Location"
            details={[
              clinic.details.address.street,
              `${clinic.details.address.city} - ${clinic.details.address.country}`,
            ]}
          />
          <FooterInfo
            title="Email"
            details={[clinic.details.email, clinic.details.feedbackEmail]}
          />
          <FooterInfo
            title="Opening Hours"
            details={[clinic.details.openingHours, clinic.details.closingHours]}
          />
          <div className="flex justify-center space-x-4">
            <SocialIcon href={clinic.socialLinks.facebook} icon={faFacebook} />
            <SocialIcon href={clinic.socialLinks.twitter} icon={faTwitter} />
            <SocialIcon href={clinic.socialLinks.instagram} icon={faInstagram} />
          </div>
        </div>
        {/* Right side: Map */}
        <div className="w-full md:w-1/2 lg:w-1/2 xl:w-1/2">
          <iframe
            title="iroyal-aesthetic-location"
            src={clinic.details.address.googleMapUrl}
            width="100%"
            height="450"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
      <div className="flex flex-col items-center border-t-2 border-blue-light py-4 text-center text-sm text-blue-hover">
        © {currentYear} iRoyal Aesthetic. All rights reserved. Part of Alpha Health Group
      </div>
    </footer>
  );
};

export default Footer;
