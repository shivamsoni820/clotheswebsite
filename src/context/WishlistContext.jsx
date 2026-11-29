import {
  createContext,
  useState,
  useEffect
} from "react";

export const WishlistContext = createContext(null);

export default function WishlistProvider({ children }) {

  const [wishlist, setWishlist] = useState(() => {

    try {

      const savedWishlist = localStorage.getItem(
        "urbanx_wishlist"
      );

      const data = savedWishlist
        ? JSON.parse(savedWishlist)
        : [];

      return Array.isArray(data) ? data : [];

    } catch {

      return [];

    }

  });

  // Save wishlist

  useEffect(() => {

    localStorage.setItem(
      "urbanx_wishlist",
      JSON.stringify(wishlist)
    );

  }, [wishlist]);

  // Check product

  function isWishlisted(productId) {

    return wishlist.some(
      (item) => item._id === productId
    );

  }

  // Add and remove product

  function toggleWishlist(product) {

    setWishlist((prev) => {

      const exists = prev.some(
        (item) => item._id === product._id
      );

      if (exists) {

        return prev.filter(
          (item) => item._id !== product._id
        );

      }

      return [...prev, product];

    });

  }

  // Remove product

  function removeFromWishlist(productId) {

    setWishlist((prev) =>

      prev.filter(
        (item) => item._id !== productId
      )

    );

  }

  // Clear wishlist

  function clearWishlist() {

    setWishlist([]);

  }

  const wishlistCount = wishlist.length;

  return (

    <WishlistContext.Provider
      value={{
        wishlist,
        wishlistCount,
        isWishlisted,
        toggleWishlist,
        removeFromWishlist,
        clearWishlist
      }}
    >

      {children}

    </WishlistContext.Provider>

  );
}