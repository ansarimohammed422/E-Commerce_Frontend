import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { products as allProducts } from '../../data/products';
import TestimonialCard from '../Cards/TestimonialCard'; // Ensure this path is correct

const HomepageTestimonials = () => {
  const featuredReviews = useMemo(() => {
    let reviews = [];
    allProducts.forEach(product => {
      if (product.reviews && product.reviews.length > 0) {
        product.reviews.forEach(review => {
          // For homepage, maybe only show highly rated ones
          if (review.rating >= 4) { 
            reviews.push({
              ...review,
              productName: product.name,
              productId: product.id,
            });
          }
        });
      }
    });
    // Sort by rating (highest first), then maybe by a review date if available (not in current data)
    reviews.sort((a, b) => b.rating - a.rating);
    return reviews.slice(0, 3); // Show top 3 featured reviews
  }, []);

  if (featuredReviews.length === 0) {
    return null; // Don't render section if no suitable reviews
  }

  return (
    <section className="py-12 md:py-16 bg-surface"> {/* Or bg-background if preferred */}
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-on-surface mb-3">
            Loved by Our Customers
          </h2>
          <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
            Here's what some of them have to say about our handcrafted quality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 md:mb-16">
          {featuredReviews.map((reviewData) => (
            <TestimonialCard
              key={`${reviewData.productId}-${reviewData.id}`}
              review={reviewData}
              productName={reviewData.productName}
              productId={reviewData.productId}
            />
          ))}
        </div>

        {allProducts.flatMap(p => p.reviews || []).length > 3 && ( // Show "View All" only if there are more reviews than featured
          <div className="text-center">
            <Link
              to="/testimonials"
              className="inline-flex items-center justify-center px-8 py-3 border border-primary text-base font-medium rounded-full text-primary hover:bg-primary-container hover:text-on-primary-container focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-surface focus:ring-primary transition-all duration-150 ease-in-out hover:scale-105 hover:-translate-y-px hover:shadow-md"
            >
              View All Testimonials
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default HomepageTestimonials;