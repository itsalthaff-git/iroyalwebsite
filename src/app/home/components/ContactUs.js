import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import SectionTitle from '@/components/SectionTitle';

const ContactUs = () => {
  return (
    <div className="mb-10 flex flex-col items-center justify-center px-4 text-center">
      <div className="mb-8">
        <SectionTitle heading="Contact Us" subheading="Any More Details ?" />
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="relative rounded-[23px] border border-slate-200 bg-gradient-to-l from-slate-200 to-slate-100 p-4 text-center">
          <div className="overflow-hidden rounded-[15px]">
            <Image
              src="assets/images/contact-us-1.png"
              alt="Placeholder Image"
              width={464}
              height={288}
              className="blur-sm"
            />
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-y-5 p-6 text-center sm:gap-y-10 md:p-12">
            <div className="text-lg font-semibold text-slate-700 sm:text-2xl">
              Talk to a consultant of our team
            </div>
            <div className="text-sm font-normal tracking-wide text-slate-500 md:text-base">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </div>
            <Link href="/contact-us">
              <button className="btn-primary text-sm sm:text-base">
                Contact Consultant
              </button>
            </Link>
          </div>
        </div>
        <div className="relative rounded-[23px] border border-slate-200 bg-gradient-to-l from-slate-200 to-slate-100 p-4 text-center">
          <div className="overflow-hidden rounded-[15px]">
            <Image
              src="assets/images/contact-us-2.png"
              alt="Placeholder Image"
              width={464}
              height={288}
              className="blur-sm"
            />
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center sm:gap-y-10 md:p-12">
            <div className="mb-2 text-2xl font-semibold text-slate-700">
              Support from help center
            </div>
            <div className="text-sm font-normal tracking-wide text-slate-500 sm:text-base">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </div>
            <Link href="/contact-us">
              <button className="btn-primary text-sm sm:text-base">
                Go To Help Center
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
