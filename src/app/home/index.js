import React from 'react';
import Hero from './components/Hero';
import Treatments from './components/Treatments';
import TeamMembers from './components/TeamMembers';
import OurGallery from './components/OurGallery';
import ContactUs from './components/ContactUs';
import Service from './components/Service';
import Testimonials from './components/Testimonials';
import About from './components/About';

const HomePage = () => {
  return (
    <>
      <Hero />
      <Treatments />
      <About />
      <TeamMembers />
      <OurGallery />
      <Service />
      <Testimonials />
      <ContactUs />
    </>
  );
};

export default HomePage;
