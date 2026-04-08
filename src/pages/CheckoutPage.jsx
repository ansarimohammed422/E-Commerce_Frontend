import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const CheckoutPage = () => {
  const { cartItems, cartItemCount, subtotal } = useCart();
  const { currentUser } = useAuth();

  // Example shipping and tax, can be more complex
  const shippingCost = cartItemCount > 0 ? 5.99 : 0;
  const taxRate = 0.07; // 7%
  const taxes = subtotal * taxRate;
  const orderTotal = subtotal + shippingCost + taxes;

  if (!currentUser) {
    // This should ideally be handled by ProtectedRoute, but as a fallback:
    return (
      <div className="py-12 px-4 text-center">
        <h1 className="text-2xl font-semibold mb-4 text-on-surface">Access Denied</h1>
        <p className="text-on-surface-variant mb-6">Please <Link to="/login" state={{ from: { pathname: '/checkout' } }} className="text-primary hover:underline">login</Link> to proceed to checkout.</p>
      </div>
    );
  }

  if (cartItemCount === 0) {
    return (
      <div className="py-12 px-4 text-center">
        <h1 className="text-2xl font-semibold mb-4 text-on-surface">Checkout</h1>
        <p className="text-on-surface-variant mb-6">Your cart is empty. Add some products before proceeding to checkout.</p>
        <Link
          to="/products"
          className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-on-primary bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-dark transition-colors"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  const handlePlaceOrder = () => {
    // In a real application, this would:
    // 1. Integrate with a payment gateway (Stripe, PayPal, etc.)
    // 2. Send order details to a backend API to record the order
    // 3. Clear the cart (optional, or upon successful payment)
    // 4. Redirect to an order confirmation page
    alert(`Order placed for ${currentUser.name || currentUser.email}!\nTotal: $${orderTotal.toFixed(2)}\n(This is a mock action. No payment processed.)`);
    // Potentially clear cart here: clearCart();
    // Potentially navigate to a thank you page: navigate('/order-confirmation');
  };

  return (
    <div className="py-8 md:py-12">
      <h1 className="text-3xl lg:text-4xl font-bold mb-8 text-center text-on-background">
        Checkout
      </h1>
      <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        {/* Order Summary */}
        <div className="lg:col-span-1 order-last lg:order-first">
          <div className="bg-surface-variant p-6 rounded-3xl shadow-sm border border-outline/20 sticky top-28"> {/* Adjust top-X based on navbar height */}
            <h2 className="text-xl font-semibold mb-6 text-on-surface-variant border-b border-outline/50 pb-4">
              Order Summary
            </h2>
            <div className="space-y-3 mb-6 text-sm text-on-surface-variant">
              <div className="flex justify-between">
                <span>Subtotal ({cartItemCount} {cartItemCount === 1 ? 'item' : 'items'})</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-medium">${shippingCost.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes ({(taxRate * 100).toFixed(0)}%)</span>
                <span className="font-medium">${taxes.toFixed(2)}</span>
              </div>
            </div>
            <div className="flex justify-between text-lg font-bold text-on-surface-variant border-t-2 border-outline/50 pt-4 mt-4">
              <span>Order Total</span>
              <span>${orderTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Checkout Form Details (Mock) */}
        <div className="lg:col-span-2 bg-surface p-6 md:p-8 rounded-3xl shadow-lg border border-outline/20">
          <h2 className="text-2xl font-semibold mb-6 text-on-surface">Shipping & Payment</h2>
          
          {/* Mock User Details */}
          <div className="mb-8 p-4 bg-primary-container rounded-xl">
            <p className="text-on-primary-container text-sm">
              Logged in as: <span className="font-medium">{currentUser.name || currentUser.email}</span>
            </p>
            {/* In a real app, you might show shipping address linked to user here */}
          </div>

          {/* Mock Form Fields - In a real app, these would be actual input fields */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-on-surface mb-2">Shipping Address</h3>
              <div className="p-4 border border-outline rounded-xl text-on-surface-variant bg-surface-variant/50">
                <p>123 Main Street</p>
                <p>Anytown, ST 12345</p>
                <p>(Placeholder Address)</p>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-on-surface mb-2">Payment Method</h3>
              <div className="p-4 border border-outline rounded-xl text-on-surface-variant bg-surface-variant/50">
                <p>Visa ending in **** 1234</p>
                <p>(Placeholder Payment Method)</p>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={handlePlaceOrder}
                className="w-full bg-primary hover:bg-primary-dark text-on-primary font-semibold py-3 px-4 rounded-full text-base transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 shadow-md hover:shadow-lg"
              >
                Place Order & Pay ${orderTotal.toFixed(2)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;