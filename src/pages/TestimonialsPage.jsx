import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { products as allProducts } from '../data/products';
import TestimonialCard from '../components/Cards/TestimonialCard'; // Assuming this path
import { HiOutlineChatBubbleLeftRight } from 'react-icons/hi2'; // Icon for empty state

const TestimonialsPage = () => {
  const allReviews = useMemo(() => {
    let reviews = [];
    allProducts.forEach(product => {
      if (product.reviews && product.reviews.length > 0) {
        product.reviews.forEach(review => {
          // Optionally filter reviews here, e.g., only 4+ stars
          // if (review.rating >= 4) {
            reviews.push({
              ...review,
              productName: product.name,
              productId: product.id,
              // Add productImageUrl for the card if needed, e.g., product.imageUrls?.[0]
            });
          // }
        });
      }
    });
    // Sort by rating (highest first) or date if available
    reviews.sort((a, b) => b.rating - a.rating); 
    return reviews;
  }, []);

  return (
    <div className="py-12 md:py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-on-background mb-4">
            What Our Customers Say
          </h1>
          <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
            Hear directly from those who have experienced our handcrafted quality and service.
          </p>
        </div>

        {allReviews.length === 0 ? (
          <div className="text-center py-16 px-6 bg-surface-variant rounded-3xl shadow-sm">
            <HiOutlineChatBubbleLeftRight className="h-16 w-16 text-primary mx-auto mb-6" />
            <p className="text-xl mb-3 text-on-surface-variant font-semibold">No Testimonials Yet.</p>
            <p className="text-on-surface-variant/80 mb-6">
              We're always working to delight our customers. Check back soon for reviews!
            </p>
            <Link
              to="/products"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-md text-on-primary bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-primary-dark transition-all duration-150 ease-in-out hover:scale-105 hover:-translate-y-px hover:shadow-lg"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {allReviews.map((reviewData) => (
              <TestimonialCard
                key={`${reviewData.productId}-${reviewData.id}`} // Ensure unique key
                review={reviewData}
                productName={reviewData.productName}
                productId={reviewData.productId}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TestimonialsPage;