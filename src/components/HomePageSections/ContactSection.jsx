import React from 'react';
import { Link } from 'react-router-dom'; // Make sure Link is imported
import { HiOutlineEnvelope, HiOutlinePhone } from 'react-icons/hi2'; // Import icons

const ContactSection = () => {
  return (
    // Removed bg-surface from here
    <section className="max-w-6xl mx-auto px-4 py-12 md:py-16 text-center"> 
      <div className="mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-on-background mb-3">Get in Touch</h2>
        <p className="text-lg text-on-surface-variant max-w-2xl mx-auto mb-10">
          Have questions, feedback, or want to discuss a project? We'd love to hear from you through any of these channels.
        </p>
        {/* Quick Contact Info Card */}
        <div className="bg-surface-variant p-6 md:p-8 rounded-3xl shadow-lg max-w-lg mx-auto text-left transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-px">
          <h3 className="text-xl font-semibold text-on-surface-variant mb-6 text-center md:text-left">Quick Contacts</h3>
          <div className="space-y-4">
            <a
              href="mailto:contact@example.com"
              className="flex items-center p-3 sm:p-4 bg-surface rounded-2xl hover:bg-primary-container/20 group transition-colors duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <div className="flex-shrink-0 inline-flex items-center justify-center h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-primary-container mr-3 sm:mr-4">
                <HiOutlineEnvelope className="h-5 w-5 sm:h-6 sm:w-6 text-on-primary-container" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-on-surface-variant/80">Email Us Directly</p>
                <p className="text-base sm:text-lg font-medium text-on-surface group-hover:text-primary">contact@example.com</p>
              </div>
            </a>
            <a
              href="tel:+1234567890"
              className="flex items-center p-3 sm:p-4 bg-surface rounded-2xl hover:bg-primary-container/20 group transition-colors duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <div className="flex-shrink-0 inline-flex items-center justify-center h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-primary-container mr-3 sm:mr-4">
                <HiOutlinePhone className="h-5 w-5 sm:h-6 sm:w-6 text-on-primary-container" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-on-surface-variant/80">Give Us a Call</p>
                <p className="text-base sm:text-lg font-medium text-on-surface group-hover:text-primary">(123) 456-7890</p>
              </div>
            </a>
          </div>
        </div>
      </div>
      <Link
        to="/contact"
        className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-md text-on-primary bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-surface focus:ring-primary-dark transition-all duration-150 ease-in-out hover:scale-105 hover:-translate-y-px hover:shadow-lg"
      >
        Or Send a Detailed Message
      </Link>
    </section>
  );
};

export default ContactSection;