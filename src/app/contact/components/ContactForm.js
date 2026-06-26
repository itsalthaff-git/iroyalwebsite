import React from 'react';

const ContactForm = () => {
  return (
    <>
      <form className="flex flex-1 flex-col space-y-6 md:p-8">
        <div className="flex flex-col space-y-4 md:flex-row md:space-x-4 md:space-y-0">
          <input
            type="text"
            placeholder="Your name"
            className="flex-1 rounded-xl border border-blue-hover/30 bg-white p-4 focus:outline-none"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="flex-1 rounded-xl border border-blue-hover/30 bg-white p-4 focus:outline-none"
          />
        </div>
        <div className="flex flex-col space-y-4 md:flex-row md:space-x-4 md:space-y-0">
          <input
            type="text"
            placeholder="Phone Number"
            className="flex-1 rounded-xl border border-blue-hover/30 bg-white p-4 focus:outline-none"
          />
          <input
            type="text"
            placeholder="Service type"
            className="flex-1 rounded-xl border border-blue-hover/30 bg-white p-4 focus:outline-none"
          />
        </div>
        <textarea
          placeholder="Your Message"
          className="h-32 resize-none rounded-xl border border-blue-hover/30 bg-white p-4 focus:outline-none"
        ></textarea>
        <button type="submit" className="btn-primary flex self-center">
          Submit
        </button>
      </form>
    </>
  );
};

export default ContactForm;
