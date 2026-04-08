import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useProducts } from "../context/ProductContext"; // Import useProducts
import toast from 'react-hot-toast'; // Import toast
import {
  HiOutlineTrash,
  HiOutlineShoppingCart,
  HiOutlineHeart,
} from "react-icons/hi2";

const WishlistPage = () => {
  const { currentUser, removeFromWishlist, loading: authLoading } = useAuth();
  const { addToCart } = useCart();
  const { products, isLoading: productsLoading, error: productsError } = useProducts(); // Get products from context
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!authLoading && !currentUser) {
      navigate("/login?message=Please log in to view your wishlist.");
    }
  }, [currentUser, authLoading, navigate]);

  const wishlistProductIds = currentUser?.wishlist || [];
  // Filter products from context based on wishlist IDs
  const wishlistProducts = React.useMemo(() => {
    if (!products || products.length === 0) return [];
    return products.filter((p) => wishlistProductIds.includes(p.id));
  }, [products, wishlistProductIds]);

  const handleRemoveFromWishlist = (productId) => {
    const product = wishlistProducts.find(p => p.id === productId); // Find product for name
    removeFromWishlist(productId);
    if (product) {
      toast(`${product.name} removed from wishlist.`, { icon: '💔' });
    } else {
      toast(`Item removed from wishlist.`, { icon: '💔' }); // Fallback if product somehow not found in local list
    }
  };

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    toast.success(`${product.name} added to cart!`); // Replaced alert
  };

  if (authLoading || productsLoading) {
    return (
      <div className="text-center py-20 text-on-surface-variant">
        Loading wishlist...
      </div>
    );
  }

  if (productsError) {
     return (
       <div className="text-center py-20 text-on-surface-variant">
         Error loading products: {productsError}
       </div>
     );
   }


  if (!currentUser) {
    return (
      <div className="text-center py-20 text-on-surface-variant">
        Please log in to see your wishlist.
      </div>
    );
  }

  return (
    <div className="py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 md:mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-on-background mb-4 sm:mb-0">
            Your Wishlist
          </h1>
          {wishlistProducts.length > 0 && (
            <p className="text-on-surface-variant">
              {wishlistProducts.length} item(s)
            </p>
          )}
        </div>

        {wishlistProducts.length === 0 ? (
          <div className="text-center py-16 px-6 bg-surface-variant rounded-3xl shadow-sm">
            <HiOutlineHeart className="h-16 w-16 text-primary mx-auto mb-6" />
            <p className="text-xl mb-3 text-on-surface-variant font-semibold">
              Your wishlist is empty.
            </p>
            <p className="text-on-surface-variant/80 mb-6">
              Looks like you haven't added any favorites yet. Start exploring!
            </p>
            <Link
              to="/products"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-md text-on-primary bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-primary-dark transition-all duration-150 ease-in-out hover:scale-105 hover:-translate-y-px hover:shadow-lg"
            >
              Discover Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {wishlistProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-surface rounded-3xl shadow-sm border border-outline/20 overflow-hidden flex flex-col
                           transition-all duration-300 ease-in-out
                           hover:shadow-xl hover:border-outline hover:-translate-y-1
                           focus-within:ring-2 focus-within:ring-primary focus-within:border-primary"
              >
                <Link
                  to={`/products/${product.id}`}
                  className="block flex-grow focus:outline-none rounded-t-3xl"
                >
                  <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-surface-container">
                    <img
                      src={product.main_image || `https://via.placeholder.com/400x400/DBEAFE/1E40AF?text=${product.name}`}
                      alt={product.name}
                      className="w-full h-full object-center object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-grow">
                    <h3 className="text-lg font-semibold text-on-surface mb-1 truncate group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-on-surface-variant mb-3 line-clamp-2 flex-grow">
                      {product.description}
                    </p>
                    <p className="text-xl font-bold text-primary mt-auto pt-2">
                      ${!isNaN(parseFloat(product.price)) ? parseFloat(product.price).toFixed(2) : "N/A"}
                    </p>
                  </div>
                </Link>
                <div className="p-4 border-t border-outline/20 space-y-3">
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="w-full inline-flex items-center justify-center gap-x-2 bg-primary hover:bg-primary-dark text-on-primary font-medium py-2.5 px-4 rounded-full transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface hover:scale-105 hover:-translate-y-px hover:shadow-md"
                  >
                    <HiOutlineShoppingCart className="h-5 w-5" />
                    Add to Cart
                  </button>
                  <button
                    onClick={() => handleRemoveFromWishlist(product.id)}
                    className="w-full inline-flex items-center justify-center gap-x-2 bg-surface-container hover:bg-error-container/60 text-on-surface-variant hover:text-error font-medium py-2.5 px-4 rounded-full border border-outline hover:border-error-container transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-error focus:ring-offset-2 focus:ring-offset-surface hover:scale-105"
                  >
                    <HiOutlineTrash className="h-5 w-5" />
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
