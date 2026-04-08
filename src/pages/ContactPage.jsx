import React from 'react';

const ContactPage = () => {
  return (
    <div className="py-12 md:py-16 bg-background text-on-background">
      <section className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-on-background">Contact Us</h1>
          <p className="text-lg md:text-xl text-on-surface-variant mt-4">
            We're here to help and answer any question you might have. We look forward to hearing from you!
          </p>
        </div>

        <div className="bg-surface p-8 md:p-12 rounded-3xl shadow-xl border border-outline/20">
          <h2 className="text-2xl font-semibold text-on-surface mb-8 text-center">Send Us a Message</h2>
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-on-surface-variant mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                id="name"
                autoComplete="name"
                className="mt-1 block w-full px-4 py-3 bg-surface-variant border border-outline rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-on-surface placeholder-on-surface-variant/50"
                placeholder="e.g. Jane Doe"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-on-surface-variant mb-1">Email Address</label>
              <input
                type="email"
                name="email"
                id="email"
                autoComplete="email"
                className="mt-1 block w-full px-4 py-3 bg-surface-variant border border-outline rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-on-surface placeholder-on-surface-variant/50"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-on-surface-variant mb-1">Subject</label>
              <input
                type="text"
                name="subject"
                id="subject"
                autoComplete="off"
                className="mt-1 block w-full px-4 py-3 bg-surface-variant border border-outline rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-on-surface placeholder-on-surface-variant/50"
                placeholder="What can we help you with?"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-on-surface-variant mb-1">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="mt-1 block w-full px-4 py-3 bg-surface-variant border border-outline rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-on-surface placeholder-on-surface-variant/50"
                placeholder="Your detailed message..."
              ></textarea>
            </div>
            <div className="pt-4">
              <button
                type="submit"
                className="w-full flex justify-center py-3 px-6 border border-transparent rounded-full shadow-sm text-base font-medium text-on-primary bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-primary-dark transition-colors duration-200"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>

        <div className="mt-12 text-center">
            <h3 className="text-xl font-semibold text-on-background mb-3">Other Ways to Reach Us</h3>
            <p className="text-on-surface-variant mb-2">
                Email: <a href="mailto:contact@example.com" className="text-primary hover:text-primary-dark underline">contact@example.com</a>
            </p>
            <p className="text-on-surface-variant">
                Phone: <a href="tel:+1234567890" className="text-primary hover:text-primary-dark underline">(123) 456-7890</a> (Mon-Fri, 9am-5pm)
            </p>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;