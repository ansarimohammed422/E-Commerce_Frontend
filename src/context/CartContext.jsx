// import React, { createContext, useContext, useState, useEffect } from 'react';

// // Create Context
// const CartContext = createContext();

// // Custom Hook to use Cart Context
// export const useCart = () => {
//   return useContext(CartContext);
// };

// // Cart Provider Component
// export const CartProvider = ({ children }) => {
//   const [cartItems, setCartItems] = useState(() => {
//     // Load initial state from localStorage if available
//     try {
//       const localData = localStorage.getItem('cartItems');
//       return localData ? JSON.parse(localData) : [];
//     } catch (error) {
//       console.error("Could not parse cart items from localStorage", error);
//       return [];
//     }
//   });

//   // Persist cart state to localStorage whenever it changes
//   useEffect(() => {
//     try {
//       localStorage.setItem('cartItems', JSON.stringify(cartItems));
//     } catch (error) {
//       console.error("Could not save cart items to localStorage", error);
//     }
//   }, [cartItems]);

//   // Add item to cart (or increase quantity if exists)
//   const addToCart = (product, quantity = 1) => {
//     console.log('--- Add to Cart ---');
//     console.log('Received Product:', JSON.stringify(product, null, 2)); // Log the full product object structure
//     console.log('Received Quantity:', quantity);
//     setCartItems(prevItems => {
//       // Ensure product and product.id are valid before finding
//       if (!product || typeof product.id === 'undefined') {
//          console.error("addToCart received invalid product:", product);
//          return prevItems; // Return previous state unchanged
//       }
//       const existingItem = prevItems.find(item => item && item.id === product.id); // Added check for item validity
//       if (existingItem) {
//         // Increase quantity
//         return prevItems.map(item =>
//           item && item.id === product.id // Added check for item validity
//             ? { ...item, quantity: (item.quantity || 0) + quantity } // Ensure item.quantity is a number
//             : item
//         );
//       } else {
//         // Add new item - ensure product has necessary properties
//         const newProduct = {
//             id: product.id,
//             name: product.name || 'Unknown Product', // Default name
//             price: typeof product.price === 'number' ? product.price : 0, // Default price
//             main_image: product.main_image || '', // Default image (use main_image)
//             // Include other essential properties expected by the cart/app
//             quantity: quantity
//         };
//         return [...prevItems, newProduct];
//       }
//     });
//   };

//   // Remove item from cart
//   const removeFromCart = (productId) => {
//     setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
//   };

//   // Update item quantity
//   const updateQuantity = (productId, quantity) => {
//     if (quantity < 1) {
//       removeFromCart(productId); // Remove if quantity drops below 1
//       return;
//     }
//     setCartItems(prevItems =>
//       prevItems.map(item =>
//         item.id === productId ? { ...item, quantity } : item
//       )
//     );
//   };

//   // Clear the entire cart
//   const clearCart = () => {
//     setCartItems([]);
//   };

//   // Calculate total items in cart
//   const cartItemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

//   // Calculate total price
//   const cartTotalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

//   // Value provided to consuming components
//   const value = {
//     cartItems,
//     addToCart,
//     removeFromCart,
//     updateQuantity,
//     clearCart,
//     cartItemCount,
//     cartTotalPrice,
//   };

//   return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
// };
//
import React, { createContext, useContext, useState, useEffect } from "react";

// Create Context
const CartContext = createContext();

// Custom Hook to use Cart Context
export const useCart = () => {
  return useContext(CartContext);
};

// Cart Provider Component
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    // Load initial state from localStorage if available
    try {
      const localData = localStorage.getItem("cartItems");
      return localData ? JSON.parse(localData) : [];
    } catch (error) {
      console.error("Could not parse cart items from localStorage", error);
      return [];
    }
  });

  // Persist cart state to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem("cartItems", JSON.stringify(cartItems));
    } catch (error) {
      console.error("Could not save cart items to localStorage", error);
    }
  }, [cartItems]);

  // Add item to cart (or increase quantity if exists)
  const addToCart = (product, quantity = 1) => {
    setCartItems((prevItems) => {
      // Ensure product and product.id are valid before finding
      if (!product || typeof product.id === "undefined") {
        console.error("addToCart received invalid product:", product);
        return prevItems; // Return previous state unchanged
      }
      const existingItem = prevItems.find(
        (item) => item && item.id === product.id,
      );

      if (existingItem) {
        // Increase quantity
        return prevItems.map((item) =>
          item && item.id === product.id
            ? { ...item, quantity: (item.quantity || 0) + quantity }
            : item,
        );
      } else {
        // Add new item - ensure product has necessary properties
        const newProduct = {
          id: product.id,
          name: product.name || "Unknown Product",
          price: typeof product.price === "number" ? product.price : 0,
          main_image: product.main_image || "",
          quantity: quantity,
        };
        return [...prevItems, newProduct];
      }
    });
  };

  // Remove item from cart
  const removeFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId),
    );
  };

  // Update item quantity
  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId); // Remove if quantity drops below 1
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity } : item,
      ),
    );
  };

  // Clear the entire cart
  const clearCart = () => {
    setCartItems([]);
  };

  // Calculate total items in cart
  const cartItemCount = cartItems.reduce(
    (count, item) => count + item.quantity,
    0,
  );

  // Calculate total price
  const cartTotalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  // Value provided to consuming components
  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartItemCount,
    cartTotalPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
