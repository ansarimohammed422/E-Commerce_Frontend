import React from 'react';

// Placeholder Icons (Consider using Material Symbols or your preferred icon library)
const QualityIcon = () => (
  <svg className="h-10 w-10 text-primary mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
const ShippingIcon = () => (
  <svg className="h-10 w-10 text-secondary mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.08a1 1 0 01.92.62l1.28 2.18M13 16h-1.5M13 16v-4a1 1 0 00-1-1h-4a1 1 0 00-1 1v4m5-4h4a1 1 0 001-1V6a1 1 0 00-1-1h-1.5" />
  </svg>
);
const SupportIcon = () => (
  <svg className="h-10 w-10 text-tertiary mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);


const ServicesSection = () => {
  const services = [
    {
      icon: <QualityIcon />,
      title: "Premium Quality",
      description: "Only the best materials and craftsmanship make the cut.",
      bgColor: "bg-primary-container"
    },
    {
      icon: <ShippingIcon />,
      title: "Fast Shipping",
      description: "Get your order delivered quickly and reliably.",
      bgColor: "bg-secondary-container"
    },
    {
      icon: <SupportIcon />,
      title: "Stellar Support",
      description: "Our friendly team is here to help you every step.",
      bgColor: "bg-tertiary-container"
    }
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
      <h2 className="text-3xl font-bold text-center text-on-background mb-12">Our Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {services.map((service, index) => (
          <div key={index} className="bg-surface-variant p-8 rounded-3xl shadow-sm border border-outline/20 transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-px">
            <div className={`inline-flex items-center justify-center h-16 w-16 rounded-2xl ${service.bgColor} mb-4`}>
              {service.icon}
            </div>
            <h3 className="text-xl font-semibold text-on-surface mb-3">{service.title}</h3>
            <p className="text-on-surface-variant text-sm">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;