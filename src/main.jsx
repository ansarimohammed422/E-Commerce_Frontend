import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';
import { CartProvider } from './context/CartContext'; // Import CartProvider
import { AuthProvider } from './context/AuthContext'; // Import AuthProvider
import ScrollToTop from './utils/ScrollToTop'; // Import ScrollToTop
import { ProductProvider } from './context/ProductContext'; // Import ProductProvider
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider> {/* Wrap with AuthProvider */}
        <CartProvider> {/* Wrap App with CartProvider */}
          <ProductProvider> {/* Wrap App with ProductProvider */}
            <ScrollToTop /> {/* Add ScrollToTop here */}
            <App />
          </ProductProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
