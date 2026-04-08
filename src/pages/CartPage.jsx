
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext'; // Import useCart hook
import { useProducts } from '../context/ProductContext'; // Import useProducts hook

const CartPage = () => {
  // Get cart state and functions from context
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    // clearCart // Uncomment if clear cart button is added
  } = useCart();
  const { products, isLoading: productsLoading, error: productsError } = useProducts();

  // Calculate totals locally
  const subtotal = cartItems.reduce((sum, cartItem) => {
    const productDetails = products.find(p => p.id === cartItem.id);
    return sum + (productDetails && !isNaN(parseFloat(productDetails.price)) ? parseFloat(productDetails.price) : 0) * cartItem.quantity;
  }, 0);
  const shipping = cartItems.length > 0 ? 5.00 : 0; // Example shipping cost
  const taxRate = 0.08; // Example tax rate (8%)
  const taxes = subtotal * taxRate;
  const total = subtotal + shipping + taxes;

  // Event Handlers using context functions
  const handleRemoveItem = (productId) => {
    removeFromCart(productId);
  };

  return (
    // Using container padding from App.jsx's main section
    <div className="py-8 md:py-12">
      <h1 className="text-3xl lg:text-4xl font-bold mb-8 text-center text-on-background">
        Shopping Cart
      </h1>

      {productsLoading && (
        <div className="text-center py-20 text-on-surface-variant">
          Loading product details...
        </div>
      )}

      {productsError && (
        <div className="text-center py-20 text-on-surface-variant">
          Error loading product details: {productsError}
        </div>
      )}

      {!productsLoading && !productsError && cartItems.length === 0 ? (
        <div className="text-center bg-surface-variant p-8 rounded-2xl shadow-sm max-w-md mx-auto border border-outline/30">
          <p className="text-xl text-on-surface-variant mb-6">Your cart is currently empty.</p>
          <Link
            to="/products"
            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-on-primary bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-dark transition-colors duration-200"
          >
            Shop Products
          </Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row lg:items-start gap-8 xl:gap-12">
          {/* Cart Items List */}
          <div className="flex-grow lg:w-2/3 bg-surface shadow-md rounded-2xl overflow-hidden border border-outline/20">
            <h2 className="text-xl font-semibold text-on-surface p-5 border-b border-outline/30 sr-only">Items</h2>
            <ul className="divide-y divide-outline/20">
              {cartItems.map(cartItem => {
                const productDetails = products.find(p => p.id === cartItem.id);

                if (!productDetails) {
                  // Handle case where product details are not found
                  return (
                    <li key={cartItem.id} className="flex flex-col sm:flex-row items-center justify-between p-5 sm:p-6 gap-5 text-on-surface-variant">
                      <span>Product with ID {cartItem.id} is no longer available.</span>
                      <button
                        onClick={() => handleRemoveItem(cartItem.id)}
                        className="text-error hover:bg-error-container/50 text-sm p-2 rounded-full transition-colors duration-200"
                        aria-label={`Remove unavailable product`}
                      >
                        Remove
                      </button>
                    </li>
                  );
                }

                const unitPrice = !isNaN(parseFloat(productDetails.price)) ? parseFloat(productDetails.price) : 0;
                const itemSubtotal = unitPrice * cartItem.quantity;

                return (
                  <li key={cartItem.id} className="flex flex-col sm:flex-row items-center p-5 sm:p-6 gap-5">
                    {/* Image */}
                    <Link to={`/products/${productDetails.id}`} className="flex-shrink-0">
                      <img
                        src={productDetails.main_image || `https://via.placeholder.com/80/DBEAFE/1E40AF?text=${encodeURIComponent(productDetails.name)}`}
                        alt={productDetails.name}
                        className="w-24 h-24 object-cover rounded-xl border border-outline/30 shadow-sm"
                      />
                    </Link>
                    {/* Details */}
                    <div className="flex-grow text-center sm:text-left">
                      <Link to={`/products/${productDetails.id}`} className="text-lg font-medium text-on-surface hover:text-primary transition-colors duration-200 block mb-1">
                        {productDetails.name}
                      </Link>
                      <p className="text-on-surface-variant text-sm mb-2">
                        Unit Price: ${unitPrice.toFixed(2)}
                      </p>
                      {/* Quantity Control */}
                      <div className="flex items-center justify-center sm:justify-start my-2 sm:my-0">
                        <span className="text-sm font-medium mr-2 text-on-surface-variant">Qty:</span>
                        <div className="flex items-center border border-outline rounded-full">
                          <button
                            onClick={() => updateQuantity(cartItem.id, cartItem.quantity - 1)}
                            className="px-3 py-1 text-base text-primary hover:bg-primary-container hover:text-on-primary-container rounded-l-full focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-150 ease-in-out hover:scale-105"
                            aria-label={`Decrease quantity for ${productDetails.name}`}
                            disabled={cartItem.quantity <= 1}
                          >
                            -
                          </button>
                          <span
                            className="w-10 text-center py-1 bg-transparent text-on-surface text-sm"
                            aria-label={`Current quantity for ${productDetails.name}`}
                          >
                            {cartItem.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(cartItem.id, cartItem.quantity + 1)}
                            className="px-3 py-1 text-base text-primary hover:bg-primary-container hover:text-on-primary-container rounded-r-full focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-150 ease-in-out hover:scale-105"
                            aria-label={`Increase quantity for ${productDetails.name}`}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                    {/* Item Subtotal */}
                    <div className="w-24 text-center sm:text-right font-semibold text-lg text-primary my-2 sm:my-0 sm:mx-4 flex-shrink-0">
                      ${itemSubtotal.toFixed(2)}
                    </div>
                    {/* Remove Button */}
                    <div className="flex-shrink-0">
                      <button
                        onClick={() => handleRemoveItem(cartItem.id)}
                        title={`Remove ${productDetails.name}`}
                        className="text-error hover:bg-error-container/50 text-sm p-2 rounded-full transition-colors duration-200"
                        aria-label={`Remove ${productDetails.name}`}
                      >
                        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-surface-variant p-6 rounded-3xl shadow-sm border border-outline/20 lg:sticky lg:top-24">
              <h2 className="text-xl font-semibold mb-6 text-on-surface-variant border-b border-outline/50 pb-4">Order Summary</h2>
              <div className="space-y-4 mb-6 text-on-surface-variant">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-on-surface-variant/80">
                  <span>Shipping</span>
                  <span className="font-medium">${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-on-surface-variant/80">
                  <span>Est. Taxes ({(taxRate * 100).toFixed(0)}%)</span>
                  <span className="font-medium">${taxes.toFixed(2)}</span>
                </div>
              </div>
              <div className="flex justify-between text-lg font-bold text-on-surface-variant border-t-2 border-outline/50 pt-4 mt-4">
                <span>Order Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button className="w-full mt-8 bg-primary hover:bg-primary-dark text-on-primary font-semibold py-3 px-4 rounded-full text-base transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 shadow-md hover:shadow-lg">
                Proceed to Checkout
              </button>
              {/* Optional: Add Clear Cart Button
              <button
                 onClick={clearCart}
                 className="w-full mt-4 text-center text-sm text-error hover:text-error/80 transition-colors duration-200"
               >
                 Clear Cart
               </button> */}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;