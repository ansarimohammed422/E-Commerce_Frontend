import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useProducts } from "../context/ProductContext";
import { useAuth } from '../context/AuthContext'; // Import useAuth

import { HiOutlineHeart, HiHeart } from 'react-icons/hi2'; // Import heart icons
import toast from 'react-hot-toast';
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";

const ProductDetailsPage = () => {
  const { productId } = useParams();
  const { addToCart } = useCart();
  const { currentUser, addToWishlist, removeFromWishlist, isInWishlist } = useAuth(); // Get auth and wishlist functions
  const [quantity, setQuantity] = useState(1); // Default quantity to 1

  const { products, isLoading, error } = useProducts();
  const product = products.find((p) => p.id === Number(productId));

  // State for the currently selected image for the main display
  const [selectedImageUrl, setSelectedImageUrl] = useState('');
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useEffect(() => {
    // Initialize selectedImageUrl when product data is available
    if (product && product.gallery_images && product.gallery_images.length > 0) {
      setSelectedImageUrl(product.gallery_images[0].image);
    } else if (product && product.main_image) { // Fallback for main image
      setSelectedImageUrl(product.main_image);
    }
  }, [product]); // Re-run when product changes

  const handleQuantityChange = (amount) => {
    setQuantity(prevQuantity => {
      const newQuantity = prevQuantity + amount;
      if (newQuantity < 1) return 1; // Minimum quantity is 1
      // Optionally, you could cap quantity based on product.stock if available
      return newQuantity;
    });
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity); // Pass the selected quantity
      toast.success(`${product.name} (x${quantity}) added to cart!`);
      setQuantity(1); // Reset quantity to 1 after adding to cart
    }
  };

  if (isLoading) {
    return (
      <div className="py-12 text-center px-4">
        <div className="bg-surface-variant p-8 rounded-2xl shadow-sm max-w-md mx-auto border border-outline/30">
          <h2 className="text-2xl font-semibold mb-4 text-primary">
            Loading Product...
          </h2>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="py-12 text-center px-4">
        <div className="bg-surface-variant p-8 rounded-2xl shadow-sm max-w-md mx-auto border border-outline/30">
          <h2 className="text-2xl font-semibold mb-4 text-error">
            {error || 'Product not found'}
          </h2>
          <p className="text-on-surface-variant mb-6">
            Sorry, we couldn't find the product you're looking for.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center justify-center px-6 py-2.5 border border-transparent text-sm font-medium rounded-full shadow-sm text-on-primary bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-dark transition-colors duration-200"
          >
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="py-12 text-center px-4">
        <div className="bg-surface-variant p-8 rounded-2xl shadow-sm max-w-md mx-auto border border-outline/30">
          <h2 className="text-2xl font-semibold mb-4 text-error">
            Product Not Found
          </h2>
          <p className="text-on-surface-variant mb-6">
            Sorry, we couldn't find the product you're looking for.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center justify-center px-6 py-2.5 border border-transparent text-sm font-medium rounded-full shadow-sm text-on-primary bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-dark transition-colors duration-200"
          >
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const isInStock = product?.availability === "In Stock";

  // Determine the list of images to display (could be imageUrls or fallback to single imageUrl)
  const displayImageUrls = (product?.gallery_images && product.gallery_images.length > 0)
    ? product.gallery_images.map((img) => img.image)
    : (product?.main_image ? [product.main_image] : []);
  
  // Prepare slides for the lightbox
  const lightboxSlides = displayImageUrls.map(url => ({ src: url }));

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setIsLightboxOpen(true);
  };

  return (
    <div className="py-8 md:py-12">
      <div className="bg-surface p-6 md:p-8 rounded-3xl shadow-lg border border-outline/20 mb-10 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* Product Image Gallery Area */}
        <div className="flex flex-col items-center\"> {/* Updated for gallery layout */}
          {/* Main Image - make it clickable */}
          <div 
            className="w-full aspect-[4/3] mb-4 bg-surface-container rounded-2xl border border-outline/10 overflow-hidden cursor-pointer group"
            onClick={() => openLightbox(displayImageUrls.indexOf(selectedImageUrl) >= 0 ? displayImageUrls.indexOf(selectedImageUrl) : 0) }
          >
            <img
              src={selectedImageUrl || `https://via.placeholder.com/800x600/DBEAFE/1E40AF?text=No+Image`}
              alt={product.name}
              className="w-full h-full object-contain transition-all duration-300 ease-in-out group-hover:scale-105" // Added group-hover effect
            />
          </div>
          {/* Thumbnails */}
          {displayImageUrls.length > 1 && ( // Only show thumbnails if more than one image
            <div className="flex flex-wrap justify-center gap-2 mt-2">
              {displayImageUrls.map((url, index) => (
                <button
                  key={index}
                  onClick={() => {
                      setSelectedImageUrl(url);
                  }}
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-lg border-2 overflow-hidden cursor-pointer transition-all duration-150
                              focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1 focus:ring-offset-surface
                              ${selectedImageUrl === url 
                                ? 'border-primary opacity-100 scale-105' 
                                : 'border-outline/30 hover:border-primary/70 opacity-75 hover:opacity-100'
                              }`}
                >
                  <img
                    src={url}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-center">
          <div className="flex justify-between items-start mb-2"> {/* Container for name and wishlist button */}
            <div>
              <span className="text-sm font-medium text-secondary uppercase tracking-wide">
                {product.category}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-on-surface mt-1 leading-tight">
                {product.name}
              </h1>
            </div>
            {/* Wishlist Button */}
            {currentUser && product && (
              <button
                onClick={() => {
                  if (isInWishlist(product.id)) {
                    removeFromWishlist(product.id);
                    toast(`${product.name} removed from wishlist.`, { icon: '💔' });
                  } else {
                    addToWishlist(product.id);
                    toast.success(`${product.name} added to wishlist!`);
                  }
                }}
                className="p-2 rounded-full hover:bg-primary-container/50 text-on-surface-variant focus:outline-none focus:ring-1 focus:ring-primary transition-colors flex-shrink-0 ml-4 mt-1"
                aria-label={isInWishlist(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                {isInWishlist(product.id) ? (
                  <HiHeart className="h-7 w-7 text-primary" />
                ) : (
                  <HiOutlineHeart className="h-7 w-7" />
                )}
              </button>
            )}
          </div>
          
          <p className="text-on-surface-variant mb-6 leading-relaxed">
            {product.description}
          </p>

          {/* Specifications Section */}
          {(product.materials || product.dimensions || product.careInstructions) && (
            <div className="mb-6 border-t border-b border-outline/30 py-4">
              <h3 className="text-lg font-semibold text-on-surface mb-3">Specifications:</h3>
              <ul className="space-y-1.5 text-sm text-on-surface-variant">
                {product.materials && (
                  <li><strong>Materials:</strong> {product.materials}</li>
                )}
                {product.dimensions && (
                  <li><strong>Dimensions:</strong> {product.dimensions}</li>
                )}
                {product.careInstructions && (
                  <li><strong>Care:</strong> {product.careInstructions}</li>
                )}
              </ul>
            </div>
          )}

          <div className="flex justify-between items-center text-sm text-on-surface-variant/80 mb-4 border-t border-outline/30 pt-4">
            <span>SKU: {product.sku}</span>
            <span
              className={`font-semibold px-2 py-0.5 rounded-md text-xs ${isInStock ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
            >
              {product.availability}
            </span>
          </div>
          <p className="text-4xl font-bold text-primary mb-8">
            ${Number(product.price).toFixed(2)}
          </p>

          {/* Quantity Selector */}
          <div className="mb-6 flex items-center">
            <label htmlFor="quantity" className="mr-4 font-medium text-on-surface">Quantity:</label>
            <div className="flex items-center border border-outline rounded-full">
              <button
                onClick={() => handleQuantityChange(-1)}
                className="px-4 py-2 text-lg text-primary hover:bg-primary-container hover:text-on-primary-container rounded-l-full focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-150 ease-in-out hover:scale-105"
                aria-label="Decrease quantity"
              >
                -
              </button>
              <input
                type="number"
                id="quantity"
                value={quantity}
                readOnly 
                className="w-12 text-center py-2 bg-transparent text-on-surface focus:outline-none"
                aria-label="Current quantity"
              />
              <button
                onClick={() => handleQuantityChange(1)}
                className="px-4 py-2 text-lg text-primary hover:bg-primary-container hover:text-on-primary-container rounded-r-full focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-150 ease-in-out hover:scale-105"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          {/* M3 Style Filled Button */}
          <button
            onClick={handleAddToCart}
            className={`w-full py-3 px-6 rounded-full text-base font-medium transition duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 shadow-sm hover:shadow-md ${
              isInStock
                ? "bg-primary hover:bg-primary-dark text-on-primary focus:ring-primary"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
            disabled={!isInStock}
          >
            {isInStock ? "Add to Cart" : "Out of Stock"}
          </button>
        </div>
      </div>

      {/* Reviews Section - M3 Card Style */}
      <div className="bg-surface p-6 md:p-8 rounded-3xl shadow-lg border border-outline/20 mb-8">
        <h2 className="text-2xl font-semibold mb-6 border-b border-outline/30 pb-4 text-on-surface">
          Customer Reviews
        </h2>
        {product.reviews && product.reviews.length > 0 ? (
          <div className="space-y-6">
            {product.reviews.map((review) => (
              <div
                key={review.id}
                className="border-b border-outline/20 last:border-b-0 pb-5"
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-on-surface">
                    {review.user}
                  </span>
                  <span className="flex items-center">
                    {/* Star Rating */}
                    {Array.from({ length: 5 }, (_, i) => (
                      <svg
                        key={i}
                        className={`w-5 h-5 fill-current ${i < review.rating ? "text-yellow-400" : "text-gray-300"}`}
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </span>
                </div>
                <p className="text-on-surface-variant text-sm">
                  {review.comment}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-on-surface-variant/80 italic text-center py-4">
            No reviews yet for this product.
          </p>
        )}
      </div>

      {/* Back Link - M3 Text Button Style (implied) */}
      <div className="text-center mt-10">
        <Link
          to="/products"
          className="inline-flex items-center text-primary hover:text-primary-dark transition-colors duration-200 font-medium group px-3 py-2 rounded-full hover:bg-primary/10"
        >
          <svg
            className="w-4 h-4 mr-1 transform group-hover:-translate-x-1 transition-transform duration-200"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
              clipRule="evenodd"
            ></path>
          </svg>
          Back to Products
        </Link>
      </div>

      {/* Lightbox Component */}
      {product && (
         <Lightbox
            open={isLightboxOpen}
            close={() => setIsLightboxOpen(false)}
            slides={lightboxSlides}
            index={lightboxIndex}
            plugins={[Zoom]}
            zoom={{
              maxZoomPixelRatio: 3,
              zoomInMultiplier: 1.5,
              doubleTapDelay: 300,
              doubleClickDelay: 500,
              doubleClickMaxStops: 2,
              keyboardMoveDistance: 50,
              wheelZoomDistanceFactor: 100,
              pinchZoomDistanceFactor: 100,
              scrollToZoom: false,
            }}
            styles={{ container: { backgroundColor: "rgba(0, 0, 0, .85)" } }}
         />
      )}
    </div>
  );
};

export default ProductDetailsPage;
