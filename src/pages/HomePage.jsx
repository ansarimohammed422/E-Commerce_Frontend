import React from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext'; // Import useProducts
import { Carousel } from 'react-responsive-carousel'; // Import Carousel
import "react-responsive-carousel/lib/styles/carousel.min.css"; // Import carousel styles
import AboutSection from '../components/HomePageSections/AboutSection';
import ContactSection from '../components/HomePageSections/ContactSection';
import ServicesSection from '../components/HomePageSections/ServicesSection';
import FeaturedProductsSection from '../components/HomePageSections/FeaturedProductsSection';
import HomepageTestimonials from '../components/HomePageSections/HomepageTestimonials'; // Import the new section

const HomePage = () => {
  const { products, isLoading: productsLoading, error: productsError } = useProducts();

  const featuredProducts = React.useMemo(() => {
    if (!products || products.length === 0) return [];
    return products.filter(p => p.is_featured);
  }, [products]);

  return (
    <div className="space-y-16 md:space-y-24 py-12 md:py-16 bg-background text-on-background">

      {/* Hero Section - Option A: Text Left, Image Right */}
      <section className="py-12 md:py-20"> {/* Adjusted padding */}
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Text Content Area */}
            <div className="text-center md:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-on-background mb-6 leading-tight">
                Welcome to MyApp
              </h1>
              <p className="text-lg md:text-xl text-on-surface-variant mb-8 max-w-xl mx-auto md:mx-0">
                Discover exceptional products designed with quality and care, delivered right to you. Experience the difference with our curated collection.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-lg text-on-primary bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-primary-dark transition-all duration-150 ease-in-out hover:scale-105 hover:-translate-y-px hover:shadow-xl"
                >
                  Shop Collection
                </Link>
                <Link
                  to="/about" // Example: Link to About page or another relevant page
                  className="inline-flex items-center justify-center px-8 py-3 border border-outline text-base font-medium rounded-full text-primary hover:bg-primary-container focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-primary transition-all duration-150 ease-in-out hover:scale-105 hover:-translate-y-px hover:shadow-md"
                >
                  Learn More
                </Link>
              </div>
            </div>

            {/* Image Area */}
            <div className="mt-8 md:mt-0">
              {productsLoading && <div className="w-full h-[400px] md:h-[500px] bg-surface-container rounded-3xl shadow-xl border border-outline/20 flex items-center justify-center text-on-surface-variant">Loading images...</div>}
              {productsError && <div className="w-full h-[400px] md:h-[500px] bg-error-container rounded-3xl shadow-xl border border-outline/20 flex items-center justify-center text-on-error-container">Error loading images.</div>}
              {!productsLoading && !productsError && featuredProducts.length > 0 && (
                <Carousel
                  autoPlay
                  infiniteLoop
                  showThumbs={false}
                  showStatus={false}
                  showArrows={false}
                  showIndicators={false}
                  interval={8000} // Changed from 5000ms
                  animationHandler="fade" // Added fade animation
                  className="rounded-3xl shadow-xl border border-outline/20 overflow-hidden"
                >
                  {featuredProducts.map((product) => (
                    <div key={product.id} className="h-[400px] md:h-[500px]">
                      <img
                        src={product.main_image || `https://via.placeholder.com/1000/700?text=${encodeURIComponent(product.name)}`}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                      {/* Optional: Add a caption or link over the image */}
                      {/* <p className="legend">{product.name}</p> */}
                    </div>
                  ))}
                </Carousel>
              )}
              {!productsLoading && !productsError && featuredProducts.length === 0 && (
                <div className="w-full h-[400px] md:h-[500px] bg-surface-container rounded-3xl shadow-xl border border-outline/20 flex items-center justify-center text-on-surface-variant">
                  No featured products to display.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <ServicesSection />

      {/* Featured Products Section - New */}
      <FeaturedProductsSection />

      {/* About Section */}
      <AboutSection />

      {/* Homepage Testimonials Section - New */}
      <HomepageTestimonials />

      {/* Contact Section */}
      <ContactSection />

      {/* Removed the old commented-out placeholder for featured products */}
    </div>
  );
};

export default HomePage;
