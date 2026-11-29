import { useState } from "react";
import { Link } from "react-router-dom";
import { FiHeart } from "react-icons/fi";
import { toast } from "sonner";

import useCart from "../hooks/useCart";
import useWishlist from "../hooks/useWishlist";

import ProductCard from "../components/ProductCard";
import QuickView from "../components/QuickView";

export default function Wishlist() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const {
    wishlist,
    wishlistCount,
    removeFromWishlist,
    clearWishlist
  } = useWishlist();

  const { addToCart } = useCart();

  function handleAddToCart(item) {
    const added = addToCart(item);

    if (!added) {
      toast.error("Not enough stock available");
      return false;
    }

    toast.success("Added to your bag");
    return true;
  }

  function handleRemove(product) {
    removeFromWishlist(product._id);
    toast.success("Removed from wishlist");
  }

  return (
    <section className="min-h-[80vh] max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-20 py-10">

      <p className="text-xs tracking-[3px] text-white/50">
        URBANX / YOUR FAVORITES
      </p>

      <div className="flex items-center justify-between gap-4 mt-3 mb-8">

        <h1 className="text-3xl md:text-5xl">
          Wishlist ({wishlistCount})
        </h1>

        {wishlist.length > 0 && (
          <button
            onClick={clearWishlist}
            className="text-xs text-white/50 underline"
          >
            Clear All
          </button>
        )}

      </div>

      {wishlist.length === 0 ? (

        <div className="py-20 text-center flex flex-col items-center">

          <FiHeart size={50} className="text-white/30" />

          <h2 className="text-2xl mt-5">
            Your wishlist is empty
          </h2>

          <p className="text-sm text-white/50 mt-3">
            Save the styles you love.
          </p>

          <Link
            to="/products"
            className="mt-6 bg-[#F1EADC] text-black px-6 py-3"
          >
            Explore Collection
          </Link>

        </div>

      ) : (

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-5">

          {wishlist.map((product) => (

            <ProductCard
              key={product._id}
              product={product}
              onQuickView={setSelectedProduct}
              onWishlist={handleRemove}
              isWishlisted={true}
            />

          ))}

        </div>

      )}

      {selectedProduct && (

        <QuickView
          key={selectedProduct._id}
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />

      )}

    </section>
  );
}