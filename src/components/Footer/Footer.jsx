import React from "react";
import { Link } from "react-router-dom";

// Import react-icons
import { FaInstagram, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  const socialLinks = [
    { name: "Instagram", href: "#", icon: <FaInstagram className="text-2xl" /> }, // Replace # with actual links, text-2xl for h-6 w-6 equivalent
    { name: "Twitter", href: "#", icon: <FaTwitter className="text-2xl" /> }, // Replace # with actual links
  ];

  const footerNavLinks = [
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" }, // Assuming a /contact route
    { name: "Testimonials", href: "/testimonials" },
    { name: "Privacy Policy", href: "/privacy" }, // Assuming a /privacy route
  ];

  return (
    <footer className="bg-surface-container text-on-surface-variant py-10 mt-auto border-t border-outline/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-y-6 md:gap-y-0">
          {/* Left Side: Brand and Copyright */}
          <div className="text-center md:text-left">
            <Link to="/" className="text-lg font-semibold text-on-surface hover:text-primary transition-colors duration-200 mb-1 inline-block">
              Papaz
            </Link>
            <p className="text-xs text-on-surface-variant/80">
              &copy; {new Date().getFullYear()} Papaz. All Rights Reserved.
            </p>
          </div>

          {/* Right Side: Navigation and Social Links */}
          <div className="flex flex-col md:flex-row items-center gap-6">
            <nav className="flex flex-wrap justify-center md:justify-end gap-x-5 gap-y-2">
              {footerNavLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-sm text-on-surface-variant hover:text-primary hover:underline transition-colors duration-200"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            <div className="flex justify-center space-x-5">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-on-surface-variant hover:text-primary transition-colors duration-200 flex items-center"
                  aria-label={link.name}
                >
                  {link.icon} {/* Icons are already h-6 w-6 */}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
