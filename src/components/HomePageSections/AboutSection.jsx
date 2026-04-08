import React from 'react';
import { Link } from 'react-router-dom'; // Assuming you might want a link
// Example icons (you'd install and import from react-icons or similar)
import { HiOutlineLightBulb, HiOutlineRocketLaunch, HiOutlineUsers } from 'react-icons/hi2';

const AboutSection = () => {
  const aboutPoints = [
    {
      icon: <HiOutlineLightBulb className="h-8 w-8 text-primary" />,
      title: "Our Mission",
      description: "To deliver innovative and high-quality solutions that empower our customers and make a positive impact. We strive for excellence in every product and service we offer.",
    },
    {
      icon: <HiOutlineRocketLaunch className="h-8 w-8 text-secondary" />,
      title: "Our Vision",
      description: "To be a leading voice in our industry, recognized for our commitment to creativity, customer satisfaction, and sustainable practices that build a better future.",
    },
    {
      icon: <HiOutlineUsers className="h-8 w-8 text-tertiary" />,
      title: "Our Values",
      description: "Integrity, Collaboration, and Continuous Improvement are at the heart of everything we do. We believe in fostering a supportive and inclusive environment.",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-on-background mb-3">About MyApp</h2>
        <p className="text-lg text-on-surface-variant max-w-3xl mx-auto">
          We are a passionate team dedicated to crafting exceptional digital experiences. 
          Learn a little more about what drives us and how we aim to serve you.
        </p>
      </div>

      <div className="bg-surface-variant p-6 md:p-10 rounded-3xl shadow-lg border border-outline/20 transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-px">
        <div className="grid md:grid-cols-3 gap-8 md:gap-10 text-center md:text-left">
          {aboutPoints.map((point, index) => (
            <div key={index} className="flex flex-col items-center md:items-start">
              <div className="flex-shrink-0 inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary-container mb-5">
                {React.cloneElement(point.icon, { className: 'h-8 w-8 text-on-primary-container' })}
              </div>
              <h3 className="text-xl font-semibold text-on-surface-variant mb-2">{point.title}</h3>
              <p className="text-on-surface-variant/80 text-sm leading-relaxed">{point.description}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-10 text-center">
          <Link
            to="/about" // Assuming you have a more detailed about page
            className="inline-flex items-center justify-center px-6 py-3 border border-primary text-base font-medium rounded-full text-primary hover:bg-primary-container hover:text-on-primary-container focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-surface-variant focus:ring-primary transition-all duration-150 ease-in-out hover:scale-105 hover:-translate-y-px hover:shadow-sm"
          >
            Learn More About Us
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;