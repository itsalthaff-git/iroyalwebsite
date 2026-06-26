import React from 'react';
import HeroBanner from '@/components/HeroBanner';
import ContactForm from './components/ContactForm';
import ContactDetail from './components/ContactDetail';
import { faEnvelope, faPhone, faLocationDot } from '@fortawesome/free-solid-svg-icons';
import clinic from '@/data/clinic-details.json';
import TestimonialsCarousel from '@/components/TestimonialsCarousel';
import SectionTitle from '@/components/SectionTitle';

const Contact = () => {
  return (
    <>
      <HeroBanner
        title="Contact"
        description="To schedule an appointment please call our Local Centre at +97142529797. For general information please complete the form above and it will be directed to the appropriate individual within our office. We want you to be the happiest, healthiest, and most beautiful person you can be, both inside and out. We look forward to hearing from you."
        imageUrl="assets/images/banners/contact-banner.png"
        isShowSocials
      />
      <div className="my-6 flex items-center justify-center">
        <div className="container flex flex-col space-y-8 p-8 md:flex-row md:space-x-8 md:space-y-0">
          <div className="flex flex-col space-y-10 p-8">
            <ContactDetail icon={faLocationDot} title="Address">
              {`${clinic.details.address.street}, ${clinic.details.address.city} `}
              <br /> {clinic.details.address.country}
            </ContactDetail>
            <ContactDetail icon={faPhone} title="Contact">
              {clinic.details.phone}
            </ContactDetail>
            <ContactDetail icon={faEnvelope} title="Email">
              {clinic.details.email}
              <br />
              {clinic.details.feedbackEmail}
            </ContactDetail>
          </div>
          {/* Horizontal divider for mobile */}
          <div className="my-4 block h-px bg-blue-hover/30 md:hidden"></div>
          {/* Vertical divider for desktop */}
          <div className="hidden w-px bg-blue-hover/30 md:block"></div>
          {/* Contact Form */}
          <ContactForm />
        </div>
      </div>
      {/* Testimonials */}
      <div className="mb-10 flex flex-col items-center justify-center">
        <SectionTitle subheading={'Google Reviews'} />
        <div className="-mt-8 flex w-[100%] flex-col items-center">
          <TestimonialsCarousel />
        </div>
      </div>
    </>
  );
};

export default Contact;
