import React, { Suspense, lazy } from 'react';
import { Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import { Toaster } from 'react-hot-toast'; // Import Toaster

// Lazy load page components
const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ProductsPage = lazy(() => import('./pages/ProductsPage'));
const ProductDetailsPage = lazy(() => import('./pages/ProductDetailsPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage')); // Add CheckoutPage
const ContactPage = lazy(() => import('./pages/ContactPage')); // Import ContactPage
const WishlistPage = lazy(() => import('./pages/WishlistPage')); // Import WishlistPage
const TestimonialsPage = lazy(() => import('./pages/TestimonialsPage')); // Import TestimonialsPage
const UserProfilePage = lazy(() => import('./pages/UserProfilePage')); // Import UserProfilePage

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Toaster 
        position="bottom-center"
        reverseOrder={false}
        toastOptions={{
          duration: 3500,
          style: {
            background: 'rgba(253, 242, 248, 0.75)', // surface (Pink 50) at 75% opacity
            color: '#500724',                       // on-surface (Dark Pink/Maroon)
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',     // For Safari compatibility
            border: '1px solid rgba(255, 255, 255, 0.15)',
            borderRadius: '12px',
            fontSize: '14px',
            padding: '12px 18px',
            boxShadow: '0 6px 20px rgba(0,0,0,0.15)',
          },
          success: {
            iconTheme: {
              primary: '#DB2777', // primary (Pink 600)
              secondary: '#FDF2F8', // surface (Pink 50)
            },
          },
          error: {
            iconTheme: {
              primary: '#DC2626', // error
              secondary: '#FFF1F2', // background (Rose 50)
            },
          },
        }}
      />
      <Navbar />

      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-8 md:pb-12">
        <Suspense fallback={<div className="flex-grow flex items-center justify-center text-lg font-medium text-on-surface-variant">Loading page...</div>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:productId" element={<ProductDetailsPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/checkout" element={<CheckoutPage />} /> {/* Add CheckoutPage route */}
            <Route path="/contact" element={<ContactPage />} /> {/* Add ContactPage route */}
            <Route path="/wishlist" element={<WishlistPage />} /> {/* Add WishlistPage route */}
            <Route path="/testimonials" element={<TestimonialsPage />} /> {/* Add TestimonialsPage route */}
            <Route path="/profile" element={<UserProfilePage />} /> {/* Add UserProfilePage route */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default App;
