import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  FiUser, FiMail, FiLogOut, FiShoppingCart, FiMapPin,
  FiSettings, FiEdit3, FiLock, FiChevronRight, FiHeart, FiPackage
} from "react-icons/fi";

const UserProfilePage = () => {
  const { currentUser, logout, loading } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (error) {
      console.error("Failed to log out:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-pink-50 dark:bg-neutral-900">
        <p className="text-xl text-pink-700 dark:text-pink-300">Loading profile...</p>
      </div>
    );
  }

  if (!currentUser) {
    React.useEffect(() => {
      navigate("/login");
    }, [navigate]);
    return null;
  }

  return (
    <div className="min-h-screen bg-pink-50 dark:bg-neutral-900 py-8 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      <div className="bg-white dark:bg-neutral-800 shadow-2xl rounded-3xl p-6 md:p-10 w-full">
        <div className="flex flex-col items-center mb-10">
          <div className="w-28 h-28 rounded-full bg-pink-600 flex items-center justify-center text-white text-5xl mb-5 shadow-lg">
            {currentUser.name ? (
              currentUser.name.charAt(0).toUpperCase()
            ) : (
              <FiUser />
            )}
          </div>
          <h1 className="text-4xl font-bold text-pink-900 dark:text-pink-100">
            {currentUser.name || "User Profile"}
          </h1>
          <p className="text-pink-700 dark:text-pink-300 mt-1">{currentUser.email}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Account Information Section - Spans two columns */}
          <div className="md:col-span-2 bg-pink-50/60 dark:bg-pink-900/30 p-6 rounded-2xl border border-pink-200/50 dark:border-pink-700/40 hover:shadow-lg transition-shadow duration-300">
            <h2 className="text-2xl font-semibold text-pink-700 dark:text-pink-300 mb-4 flex items-center">
              <FiUser className="mr-3 text-pink-600 dark:text-pink-400" size={24} />
              Account Information
            </h2>
            <div className="space-y-4">
              <div className="flex items-center">
                <FiUser className="text-pink-600 dark:text-pink-400 mr-3 flex-shrink-0" size={22} />
                <span className="text-pink-800 dark:text-pink-200">
                  <strong>Name:</strong> {currentUser.name || "N/A"}
                </span>
              </div>
              <div className="flex items-center">
                <FiMail className="text-pink-600 dark:text-pink-400 mr-3 flex-shrink-0" size={22} />
                <span className="text-pink-800 dark:text-pink-200">
                  <strong>Email:</strong> {currentUser.email}
                </span>
              </div>
            </div>
          </div>

          {/* My Wishlist Section */}
          {currentUser.wishlist && (
            <div className="bg-pink-50/60 dark:bg-pink-900/30 p-6 rounded-2xl border border-pink-200/50 dark:border-pink-700/40 hover:shadow-lg transition-shadow duration-300">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-2xl font-semibold text-pink-700 dark:text-pink-300 flex items-center">
                  <FiHeart className="mr-3 text-pink-600 dark:text-pink-400" size={24} />
                  My Wishlist
                </h2>
                <Link
                  to="/wishlist"
                  className="text-sm font-medium text-pink-600 hover:text-pink-700 dark:text-pink-400 dark:hover:text-pink-300 flex items-center py-1 px-3 rounded-full hover:bg-pink-100 dark:hover:bg-pink-800 transition-colors"
                >
                  View Wishlist <FiChevronRight className="ml-1" />
                </Link>
              </div>
              <p className="text-pink-800 dark:text-pink-200">
                You have {currentUser.wishlist.length} item(s) in your wishlist.
              </p>
            </div>
          )}

          {/* Order History Section */}
          <div className="bg-pink-50/60 dark:bg-pink-900/30 p-6 rounded-2xl border border-pink-200/50 dark:border-pink-700/40 hover:shadow-lg transition-shadow duration-300">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-semibold text-pink-700 dark:text-pink-300 flex items-center">
                <FiShoppingCart className="mr-3 text-pink-600 dark:text-pink-400" size={24} />
                Order History
              </h2>
              <Link
                to="/order-history"
                className="text-sm font-medium text-pink-600 hover:text-pink-700 dark:text-pink-400 dark:hover:text-pink-300 flex items-center py-1 px-3 rounded-full hover:bg-pink-100 dark:hover:bg-pink-800 transition-colors"
              >
                View All Orders <FiChevronRight className="ml-1" />
              </Link>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-white/50 dark:bg-neutral-700/50 rounded-lg flex justify-between items-center">
                <div className="flex items-center">
                  <FiPackage className="mr-3 text-pink-500 dark:text-pink-400" size={20} />
                  <div>
                    <p className="text-sm font-medium text-pink-800 dark:text-pink-200">Order #12345</p>
                    <p className="text-xs text-pink-600 dark:text-pink-300">Placed on: 2023-10-26</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-pink-700 dark:text-pink-200">$99.99</span>
              </div>
              <p className="text-sm text-pink-700 dark:text-pink-300 text-center">No recent orders. <Link to="/products" className="font-medium hover:underline text-pink-600 dark:text-pink-400">Start shopping!</Link></p>
            </div>
          </div>

          {/* Saved Addresses Section */}
          <div className="bg-pink-50/60 dark:bg-pink-900/30 p-6 rounded-2xl border border-pink-200/50 dark:border-pink-700/40 hover:shadow-lg transition-shadow duration-300">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-semibold text-pink-700 dark:text-pink-300 flex items-center">
                <FiMapPin className="mr-3 text-pink-600 dark:text-pink-400" size={24} />
                Saved Addresses
              </h2>
              <Link
                to="/addresses"
                className="text-sm font-medium text-pink-600 hover:text-pink-700 dark:text-pink-400 dark:hover:text-pink-300 flex items-center py-1 px-3 rounded-full hover:bg-pink-100 dark:hover:bg-pink-800 transition-colors"
              >
                Manage Addresses <FiChevronRight className="ml-1" />
              </Link>
            </div>
            <div className="space-y-3">
               <div className="p-3 bg-white/50 dark:bg-neutral-700/50 rounded-lg">
                <p className="text-sm font-medium text-pink-800 dark:text-pink-200">123 Main St, Anytown, USA</p>
                <p className="text-xs text-pink-600 dark:text-pink-300">Default Shipping</p>
              </div>
              <p className="text-sm text-pink-700 dark:text-pink-300 text-center">No saved addresses yet.</p>
            </div>
          </div>

          {/* Account Settings Section - Spans two columns */}
          <div className="md:col-span-2 bg-pink-50/60 dark:bg-pink-900/30 p-6 rounded-2xl border border-pink-200/50 dark:border-pink-700/40 hover:shadow-lg transition-shadow duration-300">
            <h2 className="text-2xl font-semibold text-pink-700 dark:text-pink-300 mb-4 flex items-center">
              <FiSettings className="mr-3 text-pink-600 dark:text-pink-400" size={24} />
              Account Settings
            </h2>
            <div className="space-y-3">
              <Link
                to="/edit-profile"
                className="flex items-center p-3 text-pink-700 dark:text-pink-200 hover:bg-pink-100 dark:hover:bg-pink-800/50 rounded-lg transition-colors"
              >
                <FiEdit3 className="mr-3 text-pink-600 dark:text-pink-400" size={20} />
                <span>Edit Profile Information</span>
                <FiChevronRight className="ml-auto text-pink-500" />
              </Link>
              <Link
                to="/change-password"
                className="flex items-center p-3 text-pink-700 dark:text-pink-200 hover:bg-pink-100 dark:hover:bg-pink-800/50 rounded-lg transition-colors"
              >
                <FiLock className="mr-3 text-pink-600 dark:text-pink-400" size={20} />
                <span>Change Password</span>
                <FiChevronRight className="ml-auto text-pink-500" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center">
          <button
            onClick={handleLogout}
            className="w-full max-w-sm flex items-center justify-center px-8 py-3 border border-transparent text-lg font-semibold rounded-full text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-300 dark:focus:ring-red-800 transition-all duration-150 ease-in-out transform hover:scale-105 active:scale-95"
          >
            <FiLogOut className="mr-2 h-5 w-5" />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;