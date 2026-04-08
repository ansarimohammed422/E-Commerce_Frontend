// import React, { createContext, useContext, useState, useEffect } from 'react';

// const AuthContext = createContext();

// export const useAuth = () => {
//   return useContext(AuthContext);
// };

// export const AuthProvider = ({ children }) => {
//   const [currentUser, setCurrentUser] = useState(null);
//   const [loading, setLoading] = useState(true); // To handle initial check of localStorage

//   useEffect(() => {
//     // Check localStorage for a logged-in user when the app loads
//     const storedUser = localStorage.getItem('currentUser');
//     if (storedUser) {
//       try {
//         const user = JSON.parse(storedUser);
//         // Ensure wishlist is an array for backward compatibility
//         if (!user.wishlist) {
//           user.wishlist = [];
//         }
//         setCurrentUser(user);
//       } catch (error) {
//         console.error("Failed to parse stored user:", error);
//         localStorage.removeItem('currentUser'); // Clear corrupted data
//       }
//     }
//     setLoading(false); // Finished loading persisted auth state
//   }, []);

//   const updateUserInStorageAndState = (user) => {
//     if (user) {
//       localStorage.setItem('currentUser', JSON.stringify(user));
//     } else {
//       localStorage.removeItem('currentUser');
//     }
//     setCurrentUser(user);
//   };

//   const login = async (username, password) => {
//     try {
//       const response = await fetch('http://127.0.0.1:8000/api/auth/login/', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ username, password }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         let errorMessages = 'Login failed';
//         if (data && (data.detail || data.non_field_errors)) {
//           errorMessages = data.detail || data.non_field_errors.join(' ');
//         }
//         throw new Error(errorMessages);
//       }

//       // Store tokens
//       localStorage.setItem('myapp_access_token', data.access);
//       localStorage.setItem('myapp_refresh_token', data.refresh);

//       // Optionally, fetch user info from backend or decode from token
//       // Try to set email and username if available, fallback to username only
//       const user = {
//         username: data.user?.username || username,
//         email: data.user?.email || "",
//         name: data.user?.name || "",
//       };
//       updateUserInStorageAndState(user);
//       return user;
//     } catch (error) {
//       console.error('Login error:', error);
//       throw error;
//     }
//   };

//   const register = async (username, email, password) => {
//     try {
//       const response = await fetch('http://127.0.0.1:8000/api/auth/register/', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ username, email, password }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         let errorMessages = 'Registration failed';
//         if (data && (data.detail || data.username || data.email || data.password)) {
//           errorMessages = [
//             data.detail,
//             ...(data.username || []),
//             ...(data.email || []),
//             ...(data.password || [])
//           ].filter(Boolean).join(' ');
//         }
//         throw new Error(errorMessages);
//       }

//       // Store tokens
//       localStorage.setItem('myapp_access_token', data.access);
//       localStorage.setItem('myapp_refresh_token', data.refresh);

//       const newUser = {
//         username: data.user.username,
//         email: data.user.email,
//         id: data.user.id,
//       };
//       updateUserInStorageAndState(newUser);
//       return newUser;
//     } catch (error) {
//       console.error('Registration error:', error);
//       throw error;
//     }
//   };

//   const logout = async () => {
//     try {
//       const refreshToken = localStorage.getItem('myapp_refresh_token');
//       const accessToken = localStorage.getItem('myapp_access_token');
//       if (refreshToken && accessToken) {
//         await fetch('http://127.0.0.1:8000/api/auth/logout/', {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//             Authorization: `Bearer ${accessToken}`,
//           },
//           body: JSON.stringify({ refresh: refreshToken }),
//         });
//       }
//     } catch (error) {
//       console.error('Logout error:', error);
//     } finally {
//       updateUserInStorageAndState(null);
//       localStorage.removeItem('myapp_access_token');
//       localStorage.removeItem('myapp_refresh_token');
//     }
//   };

//   const addToWishlist = (productId) => {
//     if (!currentUser || !currentUser.wishlist) {
//       console.warn("Cannot add to wishlist: No current user or wishlist array.");
//       return;
//     }
//     if (currentUser.wishlist.includes(productId)) return; // Already in wishlist

//     const updatedUser = {
//       ...currentUser,
//       wishlist: [...currentUser.wishlist, productId],
//     };
//     updateUserInStorageAndState(updatedUser);
//   };

//   const removeFromWishlist = (productId) => {
//     if (!currentUser || !currentUser.wishlist) {
//       console.warn("Cannot remove from wishlist: No current user or wishlist array.");
//       return;
//     }

//     const updatedUser = {
//       ...currentUser,
//       wishlist: currentUser.wishlist.filter(id => id !== productId),
//     };
//     updateUserInStorageAndState(updatedUser);
//   };

//   const isInWishlist = (productId) => {
//     if (!currentUser || !currentUser.wishlist) return false;
//     return currentUser.wishlist.includes(productId);
//   };

//   const value = {
//     currentUser,
//     loading, // Expose loading state
//     login,
//     register,
//     logout,
//     addToWishlist,
//     removeFromWishlist,
//     isInWishlist,
//   };

//   // Don't render children until loading is false to prevent UI flicker based on auth state
//   if (loading) {
//     return null; // Or some loading indicator
//   }

//   return (
//     <AuthContext.Provider value={value}>
//       {children}
//     </AuthContext.Provider>
//   );
// };
//

import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

// Define your Render API base URL here
const API_BASE_URL = "https://e-commerce-backend-4-2vax.onrender.com";

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true); // To handle initial check of localStorage

  useEffect(() => {
    // Check localStorage for a logged-in user when the app loads
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        // Ensure wishlist is an array for backward compatibility
        if (!user.wishlist) {
          user.wishlist = [];
        }
        setCurrentUser(user);
      } catch (error) {
        console.error("Failed to parse stored user:", error);
        localStorage.removeItem("currentUser"); // Clear corrupted data
      }
    }
    setLoading(false); // Finished loading persisted auth state
  }, []);

  const updateUserInStorageAndState = (user) => {
    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
    } else {
      localStorage.removeItem("currentUser");
    }
    setCurrentUser(user);
  };

  const login = async (username, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        let errorMessages = "Login failed";
        if (data && (data.detail || data.non_field_errors)) {
          errorMessages = data.detail || data.non_field_errors.join(" ");
        }
        throw new Error(errorMessages);
      }

      // Store tokens
      localStorage.setItem("myapp_access_token", data.access);
      localStorage.setItem("myapp_refresh_token", data.refresh);

      // Optionally, fetch user info from backend or decode from token
      // Try to set email and username if available, fallback to username only
      const user = {
        username: data.user?.username || username,
        email: data.user?.email || "",
        name: data.user?.name || "",
      };
      updateUserInStorageAndState(user);
      return user;
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  };

  const register = async (username, email, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/register/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        let errorMessages = "Registration failed";
        if (
          data &&
          (data.detail || data.username || data.email || data.password)
        ) {
          errorMessages = [
            data.detail,
            ...(data.username || []),
            ...(data.email || []),
            ...(data.password || []),
          ]
            .filter(Boolean)
            .join(" ");
        }
        throw new Error(errorMessages);
      }

      // Store tokens
      localStorage.setItem("myapp_access_token", data.access);
      localStorage.setItem("myapp_refresh_token", data.refresh);

      const newUser = {
        username: data.user.username,
        email: data.user.email,
        id: data.user.id,
      };
      updateUserInStorageAndState(newUser);
      return newUser;
    } catch (error) {
      console.error("Registration error:", error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      const refreshToken = localStorage.getItem("myapp_refresh_token");
      const accessToken = localStorage.getItem("myapp_access_token");
      if (refreshToken && accessToken) {
        await fetch(`${API_BASE_URL}/api/auth/logout/`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({ refresh: refreshToken }),
        });
      }
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      updateUserInStorageAndState(null);
      localStorage.removeItem("myapp_access_token");
      localStorage.removeItem("myapp_refresh_token");
    }
  };

  const addToWishlist = (productId) => {
    if (!currentUser || !currentUser.wishlist) {
      console.warn(
        "Cannot add to wishlist: No current user or wishlist array.",
      );
      return;
    }
    if (currentUser.wishlist.includes(productId)) return; // Already in wishlist

    const updatedUser = {
      ...currentUser,
      wishlist: [...currentUser.wishlist, productId],
    };
    updateUserInStorageAndState(updatedUser);
  };

  const removeFromWishlist = (productId) => {
    if (!currentUser || !currentUser.wishlist) {
      console.warn(
        "Cannot remove from wishlist: No current user or wishlist array.",
      );
      return;
    }

    const updatedUser = {
      ...currentUser,
      wishlist: currentUser.wishlist.filter((id) => id !== productId),
    };
    updateUserInStorageAndState(updatedUser);
  };

  const isInWishlist = (productId) => {
    if (!currentUser || !currentUser.wishlist) return false;
    return currentUser.wishlist.includes(productId);
  };

  const value = {
    currentUser,
    loading, // Expose loading state
    login,
    register,
    logout,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  };

  // Don't render children until loading is false to prevent UI flicker based on auth state
  if (loading) {
    return null; // Or some loading indicator
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
