import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
// import { useAuth } from '../../context/AuthContext'; // Uncomment if wishlist functionality is needed in modal
import { HiOutlineXMark, HiOutlineShoppingCart } from 'react-icons/hi2';
// import { HiOutlineHeart, HiHeart } from 'react-icons/hi2'; // Uncomment if wishlist needed

const ProductQuickViewModal = ({ product, onClose }) => {
  const { addToCart } = useCart();
  // const { currentUser, addToWishlist, removeFromWishlist, isInWishlist } = useAuth(); // Uncomment for wishlist
  const [quantity, setQuantity] = useState(1);
  const [selectedImageUrl, setSelectedImageUrl] = useState('');

  useEffect(() => {
    if (product) {
      setQuantity(1); // Reset quantity when product changes
      // Initialize selectedImageUrl based on gallery_images or main_image
      if (product.gallery_images && product.gallery_images.length > 0) {
        setSelectedImageUrl(product.gallery_images[0].image);
      } else if (product.main_image) {
        setSelectedImageUrl(product.main_image);
      } else {
        setSelectedImageUrl(''); // Fallback if no images
      }
      // Basic focus trapping: focus the modal itself
      const modalElement = document.getElementById('quick-view-modal');
      if (modalElement) {
        modalElement.focus();
      }
    }
  }, [product]);
  
  // Effect to handle 'Escape' key to close modal
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);


  if (!product) {
    return null;
  }

  const handleQuantityChange = (amount) => {
    setQuantity(prev => Math.max(1, prev + amount));
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    // Consider using toast imported and called here if you want specific message for quick view add
    // toast.success(`${product.name} (x${quantity}) added to cart!`); 
    onClose(); // Close modal after adding to cart
  };

  // Determine the list of images to display
  const displayImageUrls = (product.gallery_images && product.gallery_images.length > 0)
    ? product.gallery_images.map((img) => img.image)
    : (product.main_image ? [product.main_image] : []);


  return (
    <div 
        id="quick-view-modal"
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        aria-labelledby="quick-view-modal-title"
        role="dialog"
        aria-modal="true"
        tabIndex={-1} // Make the modal focusable for a11y (e.g., for Esc key)
    >
      {/* Backdrop */}
      <div className="fixed inset-0 bg-scrim/50 backdrop-blur-md transition-opacity" onClick={onClose} aria-hidden="true"></div>

      {/* Modal Content */}
      <div className="relative bg-surface rounded-3xl shadow-2xl border border-outline/20 w-full max-w-3xl max-h-[90vh] flex flex-col sm:flex-row overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-20 p-2 rounded-full text-on-surface-variant hover:bg-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary"
          aria-label="Close quick view"
        >
          <HiOutlineXMark className="h-6 w-6" />
        </button>

        {/* Image Side */}
        <div className="w-full sm:w-1/2 p-4 pt-10 sm:p-6 flex flex-col items-center bg-surface-container-low">
            <div className="w-full aspect-[4/3] mb-3 rounded-xl overflow-hidden border border-outline/10 bg-surface">
                <img
                    src={selectedImageUrl || `https://via.placeholder.com/600/450?text=No+Image`}
                    alt={product.name}
                    className="w-full h-full object-contain"
                />
            </div>
            {displayImageUrls.length > 1 && (
                <div className="flex flex-wrap justify-center gap-2">
                    {displayImageUrls.slice(0, 5).map((url, index) => ( // Show max 5 thumbnails
                        <button
                        key={index}
                        onClick={() => setSelectedImageUrl(url)}
                        className={`w-12 h-12 rounded-md border-2 overflow-hidden cursor-pointer transition-all
                                    focus:outline-none focus:ring-1 focus:ring-primary focus:ring-offset-1 focus:ring-offset-surface-container-low
                                    ${selectedImageUrl === url ? 'border-primary scale-105' : 'border-outline/30 hover:border-primary/70'}`}
                        >
                        <img src={url} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                        </button>
                    ))}
                </div>
            )}
        </div>

        {/* Info Side */}
        <div className="w-full sm:w-1/2 p-6 flex flex-col justify-center overflow-y-auto"> {/* Changed justify-between to justify-center if content is short */}
          <div>
            <h2 id="quick-view-modal-title" className="text-2xl lg:text-3xl font-bold text-on-surface mb-2">{product.name}</h2>
            {/* Short Description - Line clamp might need a plugin if not using Tailwind JIT, or use JS */}
            <p className="text-sm text-on-surface-variant mb-4 line-clamp-3">{product.description}</p>
            
            <p className="text-3xl font-bold text-primary mb-4">${!isNaN(parseFloat(product.price)) ? parseFloat(product.price).toFixed(2) : 'N/A'}</p>

            {/* Quantity Selector */}
            <div className="mb-6 flex items-center">
              <label htmlFor="modal-quantity" className="mr-3 font-medium text-on-surface text-sm sr-only">Quantity:</label>
              <div className="flex items-center border border-outline rounded-full">
                <button onClick={() => handleQuantityChange(-1)} className="px-3 py-1 text-lg text-primary hover:bg-primary-container hover:text-on-primary-container rounded-l-full focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-150 ease-in-out hover:scale-105" aria-label="Decrease quantity">-</button>
                <input
                    type="text" // Changed to text to avoid spinners, validation handled by buttons
                    id="modal-quantity"
                    readOnly
                    value={quantity}
                    className="w-10 text-center py-1 text-sm bg-transparent text-on-surface focus:outline-none"
                    aria-label="Current quantity"
                />
                <button onClick={() => handleQuantityChange(1)} className="px-3 py-1 text-lg text-primary hover:bg-primary-container hover:text-on-primary-container rounded-r-full focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-150 ease-in-out hover:scale-105" aria-label="Increase quantity">+</button>
              </div>
            </div>
          </div>

          <div className="mt-auto space-y-3 pt-4"> {/* Added pt-4 for spacing */}
            <button
              onClick={handleAddToCart}
              className="w-full inline-flex items-center justify-center gap-x-2 bg-primary hover:bg-primary-dark text-on-primary font-semibold py-3 px-5 rounded-full text-base transition-all duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface hover:scale-105 hover:-translate-y-px hover:shadow-md"
              disabled={product.availability === 'Out of Stock'}
            >
              <HiOutlineShoppingCart className="h-5 w-5" />
              {product.availability === 'Out of Stock' ? 'Out of Stock' : 'Add to Cart'}
            </button>
            <Link 
                to={`/products/${product.id}`} 
                onClick={onClose} // Close modal when navigating to full details
                className="block w-full text-center px-5 py-2.5 text-sm font-medium rounded-full border border-outline text-primary hover:bg-primary-container/50 focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
            >
                View Full Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductQuickViewModal;