import React, { useState, useMemo, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { products } from "../data/products";
import { useProducts } from "../context/ProductContext";
import {
  HiOutlineAdjustmentsHorizontal,
  HiOutlineXMark,
  HiOutlineHeart,
  HiHeart,
  HiOutlineEye,
} from "react-icons/hi2";
import toast from "react-hot-toast";
import ProductCardSkeleton from "../components/Skeletons/ProductCardSkeleton";
import ProductQuickViewModal from "../components/Modals/ProductQuickViewModal";

const priceRangeOptions = [
  { label: "All Prices", min: 0, max: Infinity, id: "all" },
  { label: "$0 - $30", min: 0, max: 30, id: "0-30" },
  { label: "$30 - $60", min: 30, max: 60, id: "30-60" },
  { label: "$60+", min: 60, max: Infinity, id: "60+" },
];

const ProductsPage = () => {
  const { addToCart } = useCart();
  const { currentUser, addToWishlist, removeFromWishlist, isInWishlist } =
    useAuth(); // Get auth and wishlist functions
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPriceRange, setSelectedPriceRange] = useState(
    priceRangeOptions[0],
  );
  const [selectedAvailability, setSelectedAvailability] = useState("All");
  const [isFilterPopoverOpen, setIsFilterPopoverOpen] = useState(false);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const filterPopoverRef = useRef(null);

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    toast.success(`${product.name} added to cart!`);
  };

  const openQuickView = (product) => {
    setIsQuickViewOpen(true);
    setQuickViewProduct(product); // Use the product directly from context
  };

  const closeQuickView = () => {
    setIsQuickViewOpen(false);
    setQuickViewProduct(null);
  };

  const { products, isLoading, error } = useProducts();

  const categories = useMemo(() => {
    const uniqueCategories = new Set(products.map((p) => p.category));
    return ["All", ...Array.from(uniqueCategories)];
  }, [products]);

  const availabilityOptions = useMemo(() => {
    const uniqueAvailability = new Set(products.map((p) => p.availability));
    return ["All", ...Array.from(uniqueAvailability)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearchTerm =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      const matchesPrice =
        product.price >= selectedPriceRange.min &&
        product.price < selectedPriceRange.max;

      const matchesAvailability =
        selectedAvailability === "All" ||
        product.availability === selectedAvailability;

      return (
        matchesSearchTerm &&
        matchesCategory &&
        matchesPrice &&
        matchesAvailability
      );
    });
  }, [
    products,
    searchTerm,
    selectedCategory,
    selectedPriceRange,
    selectedAvailability,
  ]);

  const resetFiltersAndClosePopover = () => {
    setSearchTerm("");
    setSelectedCategory("All");
    setSelectedPriceRange(priceRangeOptions[0]);
    setSelectedAvailability("All");
    setIsFilterPopoverOpen(false);
  };

  useEffect(() => {
    if (error) {
      console.error("Error fetching products:", error);
      toast.error(error);
    }
  }, [error]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        filterPopoverRef.current &&
        !filterPopoverRef.current.contains(event.target)
      ) {
        const filterButton = document.getElementById("filter-popover-button");
        if (filterButton && filterButton.contains(event.target)) {
          return;
        }
        setIsFilterPopoverOpen(false);
      }
    }
    if (isFilterPopoverOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isFilterPopoverOpen]);

  return (
    <div className="py-8 md:py-12">
      <h1 className="text-3xl sm:text-4xl font-bold text-center mb-8 text-on-background">
        Our Products
      </h1>

      <div className="mb-8 px-4 flex justify-center">
        <div className="flex gap-x-3 items-center w-full max-w-xl">
          <div className="flex-grow">
            <input
              id="product-search"
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-5 py-3 text-base bg-surface text-on-surface placeholder-on-surface-variant border border-outline focus:border-primary focus:ring-2 focus:ring-primary/30 rounded-full shadow-sm transition duration-200"
            />
          </div>
          <button
            id="filter-popover-button"
            onClick={() => setIsFilterPopoverOpen((prev) => !prev)}
            className="flex-shrink-0 inline-flex items-center justify-center px-4 py-3 text-sm font-medium rounded-full border border-outline bg-surface-container text-on-surface-container hover:bg-primary-container/50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1 focus:ring-offset-background transition-all duration-150 ease-in-out hover:scale-105"
            aria-expanded={isFilterPopoverOpen}
            aria-controls="filter-popover"
          >
            <HiOutlineAdjustmentsHorizontal className="h-5 w-5 mr-1.5" />
            Filters
          </button>
        </div>
      </div>

      {isFilterPopoverOpen && (
        <>
          <div
            className="fixed inset-0 bg-scrim/30 backdrop-blur-sm z-40"
            onClick={() => setIsFilterPopoverOpen(false)}
            aria-hidden="true"
          ></div>

          <div
            id="filter-popover"
            ref={filterPopoverRef}
            className="fixed inset-x-4 top-28 sm:top-32 md:inset-x-auto md:right-8 md:w-96 max-h-[75vh] bg-surface rounded-2xl shadow-xl border border-outline/20 z-50 p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="filter-popover-title"
          >
            <div className="flex justify-between items-center mb-6">
              <h2
                id="filter-popover-title"
                className="text-xl font-semibold text-on-surface"
              >
                Filters
              </h2>
              <button
                onClick={() => setIsFilterPopoverOpen(false)}
                className="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant focus:outline-none focus:ring-1 focus:ring-primary"
                aria-label="Close filters"
              >
                <HiOutlineXMark className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-medium text-on-surface-variant mb-2">
                  Category:
                </h3>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-full border transition-all duration-150 ease-in-out hover:scale-105
                                  focus:outline-none focus:ring-1 focus:ring-primary
                                  ${
                                    selectedCategory === category
                                      ? "bg-primary-container text-on-primary-container border-primary-container shadow-sm"
                                      : "bg-surface-container hover:bg-primary-container/30 text-on-surface-variant border-outline hover:border-primary-container/50"
                                  }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-on-surface-variant mb-2">
                  Price:
                </h3>
                <div className="flex flex-wrap gap-2">
                  {priceRangeOptions.map((range) => (
                    <button
                      key={range.id}
                      onClick={() => setSelectedPriceRange(range)}
                      className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-full border transition-all duration-150 ease-in-out hover:scale-105
                                  focus:outline-none focus:ring-1 focus:ring-primary
                                  ${
                                    selectedPriceRange.id === range.id
                                      ? "bg-primary-container text-on-primary-container border-primary-container shadow-sm"
                                      : "bg-surface-container hover:bg-primary-container/30 text-on-surface-variant border-outline hover:border-primary-container/50"
                                  }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-on-surface-variant mb-2">
                  Availability:
                </h3>
                <div className="flex flex-wrap gap-2">
                  {availabilityOptions.map((avail) => (
                    <button
                      key={avail}
                      onClick={() => setSelectedAvailability(avail)}
                      className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-full border transition-all duration-150 ease-in-out hover:scale-105
                                  focus:outline-none focus:ring-1 focus:ring-primary
                                  ${
                                    selectedAvailability === avail
                                      ? "bg-primary-container text-on-primary-container border-primary-container shadow-sm"
                                      : "bg-surface-container hover:bg-primary-container/30 text-on-surface-variant border-outline hover:border-primary-container/50"
                                  }`}
                    >
                      {avail}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-3 border-t border-outline/30">
                <button
                  onClick={resetFiltersAndClosePopover}
                  className="flex-1 order-2 sm:order-1 px-4 py-2.5 text-sm font-medium rounded-full border border-outline text-on-surface-variant hover:bg-surface-container-high hover:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-150 ease-in-out hover:scale-105"
                >
                  Clear All Filters
                </button>
                <button
                  onClick={() => setIsFilterPopoverOpen(false)}
                  className="flex-1 order-1 sm:order-2 px-4 py-2.5 text-sm font-medium rounded-full bg-primary text-on-primary hover:bg-primary-dark focus:outline-none focus:ring-1 focus:ring-primary-dark transition-all duration-150 ease-in-out hover:scale-105"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8 px-4">
        {isLoading ? (
          Array.from({ length: 8 }).map((_, index) => (
            <ProductCardSkeleton key={index} />
          ))
        ) : error ? (
          <div className="col-span-full text-center py-16 px-6 bg-surface-variant rounded-3xl shadow-sm">
            <p className="text-xl mb-4 text-on-surface-variant">{error}</p>
          </div>
        ) : filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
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
                  {/* Consistent with FeaturedProducts */}
                  <img
                    src={
                      product.main_image
                        ? product.main_image
                        : `https://via.placeholder.com/400x400/DBEAFE/1E40AF?text=${product.name}`
                    }
                    alt={product.name}
                    className="w-full h-[400px] object-center object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                {/* Info section */}
                <div className="p-5 flex flex-col flex-grow">
                  <h2 className="text-lg font-semibold text-on-surface mb-1 truncate group-hover:text-primary transition-colors">
                    {product.name}
                  </h2>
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
              {/* Button section */}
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
                    className="flex-1 bg-primary hover:bg-primary-dark text-on-primary font-medium py-2.5 px-4 rounded-full transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface hover:scale-105 hover:-translate-y-px hover:shadow-md"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          // No products message
          <div className="col-span-full text-center py-16 px-6 bg-surface-variant rounded-3xl shadow-sm">
            <p className="text-xl mb-4 text-on-surface-variant">
              No products found matching your criteria.
            </p>
            <p className="text-on-surface-variant/80">
              Try adjusting your search or filters!
            </p>
          </div>
        )}
      </div>
      {isQuickViewOpen && quickViewProduct && (
        <ProductQuickViewModal
          product={quickViewProduct}
          onClose={closeQuickView}
        />
      )}
    </div>
  );
};

export default ProductsPage;
