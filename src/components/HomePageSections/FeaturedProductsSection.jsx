import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import { useCart } from "../../context/CartContext"; // To use addToCart
import { useAuth } from "../../context/AuthContext";
import { HiOutlineHeart, HiHeart, HiOutlineEye } from "react-icons/hi2"; // Import heart icons & Eye icon
import toast from "react-hot-toast"; // Import toast
import ProductCardSkeleton from "../Skeletons/ProductCardSkeleton"; // Import skeleton
import ProductQuickViewModal from "../Modals/ProductQuickViewModal"; // Import Quick View Modal
import { useProducts } from "../../context/ProductContext";

const FeaturedProductsSection = () => {
  const { products, isLoading } = useProducts();
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const { addToCart } = useCart();
  const { currentUser, addToWishlist, removeFromWishlist, isInWishlist } =
    useAuth(); // Get auth and wishlist functions
  const featuredProducts = products.filter(product => product.is_featured); // Filter based on backend flag

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    toast.success(`${product.name} added to cart!`);
  };

  const openQuickView = (product) => {
    setQuickViewProduct(product);
    setIsQuickViewOpen(true);
  };

  const closeQuickView = () => {
    setIsQuickViewOpen(false);
    setQuickViewProduct(null);
  };

  if (!isLoading && products.length === 0) {
    return null; // Don't render section if no products
  }

  return (
    <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-on-background mb-3">
          Featured Products
        </h2>
        <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
          Check out some of our hand-picked favorites and bestsellers.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-12 md:mb-16">
        {isLoading
          ? Array.from({ length: featuredProducts.length || 4 }).map((_, index) => ( // Skeleton count based on potential items
              <ProductCardSkeleton key={index} />
            ))
          : featuredProducts.map((product) => (
              <div
                key={product.id}
                className="group relative bg-surface rounded-3xl shadow-sm border border-outline/20 overflow-hidden flex flex-col
                         transition-all duration-300 ease-in-out
                         hover:shadow-xl hover:border-outline hover:-translate-y-1
                         focus-within:ring-2 focus-within:ring-primary focus-within:border-primary"
              >
                {/* Wishlist Button */}
                {currentUser && (
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (isInWishlist(product.id)) {
                        removeFromWishlist(product.id);
                        toast(`${product.name} removed from wishlist.`, {
                          icon: "💔",
                        });
                      } else {
                        addToWishlist(product.id);
                        toast.success(`${product.name} added to wishlist!`);
                      }
                    }}
                    className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-surface/70 backdrop-blur-sm hover:bg-primary-container/70 text-on-surface-variant focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                    aria-label={
                      isInWishlist(product.id)
                        ? "Remove from wishlist"
                        : "Add to wishlist"
                    }
                  >
                    {isInWishlist(product.id) ? (
                      <HiHeart className="h-6 w-6 text-primary" />
                    ) : (
                      <HiOutlineHeart className="h-6 w-6" />
                    )}
                  </button>
                )}
                <Link
                  to={`/products/${product.id}`}
                  className="block flex-grow focus:outline-none rounded-t-3xl"
                >
                  <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-surface-container">
                    {" "}
                    {/* Changed bg-gray-100 to a theme color */}
                    <img
                      src={
                        product.main_image
                          ? product.main_image
                          : `https://via.placeholder.com/400x400/DBEAFE/1E40AF?text=${product.name}`
                      }
                      alt={product.name}
                      className="w-full h-full object-center object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-grow">
                    <h3 className="text-lg font-semibold text-on-surface mb-1 truncate group-hover:text-primary transition-colors">
                      {" "}
                      {/* Changed h2 to h3 for semantics */}
                      {product.name}
                    </h3>
                    <p className="text-sm text-on-surface-variant mb-3 line-clamp-2 flex-grow">
                      {product.description}
                    </p>
                    <p className="text-xl font-bold text-primary mt-auto pt-2">
                      $
                      {!isNaN(parseFloat(product.price))
                        ? parseFloat(product.price).toFixed(2)
                        : "N/A"}
                    </p>
                  </div>
                </Link>
                <div className="p-4 pt-2 border-t border-outline/10 mt-auto">
                  <div className="flex gap-x-3">
                    <button
                      onClick={() => openQuickView(product)}
                      className="flex-1 inline-flex items-center justify-center gap-x-1.5 text-sm font-medium rounded-full py-2.5 px-4 border border-outline text-on-surface-variant hover:bg-surface-container hover:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-150 ease-in-out hover:scale-105"
                      title="Quick View"
                    >
                      <HiOutlineEye className="h-5 w-5" />
                      Quick View
                    </button>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex-1 bg-primary hover:bg-primary-dark text-on-primary font-medium py-2.5 px-4 rounded-full
                                  transition-all duration-200 ease-in-out
                                  focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface
                                  hover:scale-105 hover:-translate-y-px hover:shadow-md"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
      </div>

      {isQuickViewOpen && quickViewProduct && (
        <ProductQuickViewModal
          product={quickViewProduct}
          onClose={closeQuickView}
        />
      )}

      <div className="text-center">
        <Link
          to="/products"
          className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-md text-on-primary bg-primary hover:bg-primary-dark
              focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-primary-dark
              transition-all duration-150 ease-in-out
              hover:scale-105 hover:-translate-y-px hover:shadow-lg"
        >
          View All Products
        </Link>
      </div>
    </section>
  );
};

export default FeaturedProductsSection;
