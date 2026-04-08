import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
// Import react-icons
import {
  HiOutlineBars3,
  HiOutlineXMark,
  HiOutlineUserCircle,
  HiOutlineShoppingCart,
  HiOutlineHome,
  HiOutlineShoppingBag,
  HiOutlineInformationCircle,
  HiOutlineArrowRightOnRectangle,
  HiOutlineUserPlus,
  HiOutlineUser,
  HiOutlineArrowLeftOnRectangle,
  HiOutlineEnvelope, // Added Contact icon
  HiOutlineHeart, // Added Heart icon for Wishlist
} from "react-icons/hi2";

const Navbar = () => {
  const { cartItemCount } = useCart();
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [showNav, setShowNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const profileDropdownRef = React.useRef(null);

  const toggleProfileDropdown = () => {
    setIsProfileDropdownOpen((prev) => !prev);
    setIsMenuOpen(false);
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
      setIsMenuOpen(false);
      setIsProfileDropdownOpen(false); // Also close profile dropdown on logout
      setShowNav(true);
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollThreshold = 100;
      if (currentScrollY > scrollThreshold) {
        setShowNav(currentScrollY <= lastScrollY);
      } else {
        setShowNav(true);
      }
      setLastScrollY(currentScrollY <= 0 ? 0 : currentScrollY);
    };
    setLastScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileDropdownRef.current &&
        !profileDropdownRef.current.contains(event.target)
      ) {
        const profileButton = document.getElementById("profile-menu-button");
        if (profileButton && profileButton.contains(event.target)) {
          return;
        }
        setIsProfileDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [profileDropdownRef]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setIsProfileDropdownOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center h-10 px-4 rounded-full text-sm font-semibold transition-all duration-150 ease-in-out ${
      isActive
        ? "bg-secondary-container text-on-secondary-container scale-100"
        : "text-on-surface-variant hover:bg-primary-container/60 hover:text-on-primary-container hover:scale-[1.03]"
    }`;

  const mobileNavLinkClass = ({ isActive }) =>
    `block w-full text-left px-4 py-3 rounded-xl text-base font-semibold transition-all duration-150 ease-in-out ${
      isActive
        ? "bg-secondary-container text-on-secondary-container"
        : "text-on-surface-variant hover:bg-primary-container/60 hover:text-on-primary-container hover:translate-x-1"
    }`;

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-in-out ${showNav ? "translate-y-0" : "-translate-y-full"}`}
    >
      <nav className="mt-6 mx-4 sm:mx-6 bg-surface/60 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <Link
                to="/"
                className="text-3xl font-bold bg-[linear-gradient(to_right,#4285F4,#DB4437,#F4B400,#0F9D58)] bg-clip-text text-transparent"
              >
                Papaz
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex md:items-center md:space-x-1">
              <NavLink to="/" className={navLinkClass} end>
                <HiOutlineHome className="mr-1.5 h-5 w-5" />
                <span>Home</span>
              </NavLink>
              <NavLink to="/products" className={navLinkClass}>
                <HiOutlineShoppingBag className="mr-1.5 h-5 w-5" />
                <span>Products</span>
              </NavLink>
              <NavLink to="/about" className={navLinkClass}>
                <HiOutlineInformationCircle className="mr-1.5 h-5 w-5" />
                <span>About</span>
              </NavLink>
              <NavLink to="/contact" className={navLinkClass}>
                <HiOutlineEnvelope className="mr-1.5 h-5 w-5" />
                <span>Contact</span>
              </NavLink>

              {currentUser && (
                <NavLink
                  to="/wishlist"
                  className={`${navLinkClass({ isActive: false })} relative !p-2`}
                  title="My Wishlist"
                >
                  <HiOutlineHeart className="h-6 w-6" />
                  {currentUser.wishlist && currentUser.wishlist.length > 0 && (
                    <span className="absolute top-0 right-0 transform translate-x-1/4 -translate-y-1/4 text-xs bg-primary text-on-primary font-medium rounded-full h-5 w-5 flex items-center justify-center">
                      {currentUser.wishlist.length}
                    </span>
                  )}
                  <span className="sr-only">Wishlist</span>
                </NavLink>
              )}

              <NavLink to="/cart" className={`${navLinkClass} relative !p-2`}>
                <HiOutlineShoppingCart className="h-6 w-6" />
                {cartItemCount > 0 && (
                  <span className="absolute top-0 right-0 transform translate-x-1/4 -translate-y-1/4 text-xs bg-error text-on-error font-medium rounded-full h-5 w-5 flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
                <span className="sr-only">Cart</span>
              </NavLink>

              {/* Profile Dropdown Button and Menu */}
              <div className="relative" ref={profileDropdownRef}>
                <button
                  id="profile-menu-button"
                  onClick={toggleProfileDropdown}
                  className={`${navLinkClass({ isActive: false })} !p-2`}
                  aria-expanded={isProfileDropdownOpen}
                  aria-haspopup="true"
                >
                  <span className="sr-only">Open user menu</span>
                  <HiOutlineUserCircle className="h-6 w-6" />
                </button>

                {isProfileDropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-56 origin-top-right rounded-2xl bg-surface shadow-xl ring-1 ring-black ring-opacity-5 focus:outline-none border border-outline/20 backdrop-blur-xl bg-opacity-80"
                    role="menu"
                    aria-orientation="vertical"
                    aria-labelledby="profile-menu-button"
                    tabIndex="-1"
                  >
                    <div className="py-1" role="none">
                      {currentUser ? (
                        <>
                          <div className="px-4 py-3 border-b border-outline/20">
                            <p
                              className="text-sm text-on-surface-variant"
                              role="none"
                            >
                              Signed in as
                            </p>
                            <p
                              className="text-sm font-semibold text-on-surface truncate"
                              role="none"
                            >
                              {currentUser.name || currentUser.email || currentUser.username}
                            </p>
                          </div>
                          <NavLink
                            to="/profile"
                            className="flex items-center w-full text-left px-4 py-2 text-sm font-semibold text-on-surface-variant hover:bg-primary-container/50 hover:text-on-primary-container rounded-md transition-all duration-150 ease-in-out hover:translate-x-1"
                            role="menuitem"
                            tabIndex="-1"
                            onClick={() => setIsProfileDropdownOpen(false)}
                          >
                            <HiOutlineUser className="mr-2 h-5 w-5" />
                            <span>My Profile</span>
                          </NavLink>
                          <button
                            onClick={() => {
                              handleLogout();
                              setIsProfileDropdownOpen(false);
                            }}
                            className="flex items-center w-full text-left px-4 py-2 text-sm font-semibold text-error hover:bg-error-container/60 rounded-b-xl transition-all duration-150 ease-in-out hover:translate-x-1"
                            role="menuitem"
                            tabIndex="-1"
                          >
                            <HiOutlineArrowLeftOnRectangle className="mr-2 h-5 w-5" />
                            <span>Logout</span>
                          </button>
                        </>
                      ) : (
                        <>
                          <NavLink
                            to="/login"
                            className={({ isActive }) =>
                              `flex items-center px-4 py-2 text-sm font-semibold rounded-t-xl transition-all duration-150 ease-in-out ${isActive ? "bg-secondary-container text-on-secondary-container" : "text-on-surface-variant hover:bg-primary-container/50 hover:text-on-primary-container hover:translate-x-1"}`
                            }
                            role="menuitem"
                            tabIndex="-1"
                            onClick={() => setIsProfileDropdownOpen(false)}
                          >
                            <HiOutlineArrowRightOnRectangle className="mr-2 h-5 w-5" />
                            <span>Login</span>
                          </NavLink>
                          <NavLink
                            to="/register"
                            className={({ isActive }) =>
                              `flex items-center px-4 py-2 text-sm font-semibold rounded-b-xl transition-all duration-150 ease-in-out ${isActive ? "bg-secondary-container text-on-secondary-container" : "text-on-surface-variant hover:bg-primary-container/50 hover:text-on-primary-container hover:translate-x-1"}`
                            }
                            role="menuitem"
                            tabIndex="-1"
                            onClick={() => setIsProfileDropdownOpen(false)}
                          >
                            <HiOutlineUserPlus className="mr-2 h-5 w-5" />
                            <span>Register</span>
                          </NavLink>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Controls */}
            <div className="md:hidden flex items-center">
              <NavLink
                to="/cart"
                className={`${navLinkClass({ isActive: false })} !p-2 mr-1 relative`} // Applied isActive:false for button consistency
              >
                <HiOutlineShoppingCart className="h-6 w-6" />
                {cartItemCount > 0 && (
                  <span className="absolute top-0 right-0 transform translate-x-1/4 -translate-y-1/4 text-xs bg-error text-on-error font-medium rounded-full h-5 w-5 flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
                <span className="sr-only">Cart</span>
              </NavLink>
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-full text-on-surface-variant hover:bg-primary-container/50 hover:text-on-primary-container focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-150 ease-in-out hover:scale-110"
                aria-expanded={isMenuOpen}
                aria-label="Toggle menu"
              >
                <span className="sr-only">Open main menu</span>
                {isMenuOpen ? (
                  <HiOutlineXMark className="h-6 w-6" />
                ) : (
                  <HiOutlineBars3 className="h-6 w-6" />
                )}{" "}
                {/* FIXED HERE */}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu (Dropdown) */}
        <div
          className={`md:hidden ${isMenuOpen ? "block" : "hidden"} absolute top-full mt-2 left-0 right-0 w-full z-40 bg-surface/60 backdrop-blur-xl shadow-xl rounded-2xl border border-white/20`}
        >
          <div className="px-3 pt-2 pb-3 space-y-1">
            <NavLink
              to="/"
              className={mobileNavLinkClass}
              onClick={() => {
                setIsMenuOpen(false);
                setShowNav(true);
                setIsProfileDropdownOpen(false);
              }}
              end
            >
              <HiOutlineHome className="mr-2 h-5 w-5" />
              <span>Home</span>
            </NavLink>
            <NavLink
              to="/products"
              className={mobileNavLinkClass}
              onClick={() => {
                setIsMenuOpen(false);
                setShowNav(true);
                setIsProfileDropdownOpen(false);
              }}
            >
              <HiOutlineShoppingBag className="mr-2 h-5 w-5" />
              <span>Products</span>
            </NavLink>
            <NavLink
              to="/contact"
              className={mobileNavLinkClass}
              onClick={() => {
                setIsMenuOpen(false);
                setShowNav(true);
                setIsProfileDropdownOpen(false);
              }}
            >
              <HiOutlineEnvelope className="mr-2 h-5 w-5" />
              <span>Contact Us</span>
            </NavLink>
            {currentUser ? (
              <>
                <NavLink
                  to="/wishlist"
                  className={mobileNavLinkClass}
                  onClick={() => {
                    setIsMenuOpen(false);
                    setShowNav(true);
                    setIsProfileDropdownOpen(false);
                  }}
                >
                  <HiOutlineHeart className="mr-2 h-5 w-5" />
                  <span>My Wishlist</span>
                  {currentUser.wishlist && currentUser.wishlist.length > 0 && (
                    <span className="ml-auto bg-primary-container text-on-primary-container text-xs font-semibold px-2 py-0.5 rounded-full">
                      {currentUser.wishlist.length}
                    </span>
                  )}
                </NavLink>
                <NavLink
                  to="/profile"
                  className={({ isActive }) =>
                    `flex items-center px-4 py-3 text-base font-semibold transition-all duration-150 ease-in-out ${
                      isActive
                        ? "bg-primary-container text-on-primary-container"
                        : "text-on-surface-variant hover:bg-surface-variant hover:text-on-surface-variant hover:translate-x-1"
                    }`
                  }
                  onClick={() => {
                    setIsMenuOpen(false);
                    setShowNav(true);
                  }}
                >
                  <HiOutlineUser className="mr-2 h-5 w-5" />
                  <span>My Profile</span>
                </NavLink>
                <div className="px-4 py-3 text-base font-semibold text-on-surface-variant border-t border-outline/20 mt-1 pt-3">
                  Hi, {currentUser.name || (currentUser.email ? currentUser.email.split("@")[0] : currentUser.username)}
                </div>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className={`${mobileNavLinkClass({ isActive: false })} w-full text-left !text-error hover:!bg-error-container/60 flex items-center`}
                >
                  <HiOutlineArrowLeftOnRectangle className="mr-2 h-5 w-5" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/about"
                  className={mobileNavLinkClass}
                  onClick={() => {
                    setIsMenuOpen(false);
                    setShowNav(true);
                    setIsProfileDropdownOpen(false);
                  }}
                >
                  <HiOutlineInformationCircle className="mr-2 h-5 w-5" />
                  <span>About</span>
                </NavLink>
                <NavLink
                  to="/login"
                  className={mobileNavLinkClass}
                  onClick={() => {
                    setIsMenuOpen(false);
                    setShowNav(true);
                    setIsProfileDropdownOpen(false);
                  }}
                >
                  <HiOutlineArrowRightOnRectangle className="mr-2 h-5 w-5" />
                  <span>Login</span>
                </NavLink>
                <NavLink
                  to="/register"
                  className={mobileNavLinkClass}
                  onClick={() => {
                    setIsMenuOpen(false);
                    setShowNav(true);
                    setIsProfileDropdownOpen(false);
                  }}
                >
                  <HiOutlineUserPlus className="mr-2 h-5 w-5" />
                  <span>Register</span>
                </NavLink>
              </>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
