import { useState } from "react";
import { FiHeart, FiPlus } from "react-icons/fi";
import ProductImage from "./ProductImage";

export default function ProductCard({
  product,
  onQuickView,
  onWishlist,
  isWishlisted = false
}) {

  const [isHovered, setIsHovered] = useState(false);

  const price = product.discountPrice ?? product.price;

  const frontImage = product.images[0];
  const backImage = product.images[1] || frontImage;

  return (

    <article
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative w-full aspect-[3/4] overflow-hidden bg-[#292929]"
    >

      {/* Front Image */}

      <ProductImage
        src={frontImage}
        alt={product.name}
        className={`absolute inset-0 transition-opacity duration-500 ${
          isHovered ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Back Image */}

      <ProductImage
        src={backImage}
        alt={`${product.name} back view`}
        className={`absolute inset-0 transition-all duration-500 ${
          isHovered
            ? "opacity-100 scale-105"
            : "opacity-0"
        }`}
      />

      {/* Gradient Overlay */}

      <div className="absolute inset-0 bg-linear-to-t from-black/90 via-transparent to-transparent pointer-events-none" />

      {/* New Arrival */}

      {product.isNewArrival && (

        <span className="absolute top-3 left-3 bg-black/40 backdrop-blur-md px-3 py-2 text-[10px] tracking-[2px] text-white">

          NEW DROP

        </span>

      )}

      {/* Wishlist */}

      <button
        onClick={() => onWishlist(product)}
        aria-label="Toggle wishlist"
        aria-pressed={isWishlisted}
        className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition"
      >

        <FiHeart
          size={18}
          fill={isWishlisted ? "currentColor" : "none"}
        />

      </button>

      {/* Desktop Quick Add */}

      <div className="absolute inset-0 hidden lg:flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none">

        <button
          onClick={() => onQuickView(product)}
          className="pointer-events-auto bg-[#171717]/90 backdrop-blur-md px-8 py-6 text-sm text-white hover:bg-[#F1EADC] hover:text-black transition"
        >

          Add to Cart

        </button>

      </div>

      {/* Product Information */}

      <div className="absolute bottom-0 left-0 w-full flex items-end justify-between gap-2 p-3 md:p-5">

        <div className="min-w-0">

          <h3 className="text-xs sm:text-sm lg:text-base font-medium text-[#F1EADC]">

            {product.name}

          </h3>

          <p className="text-[10px] md:text-xs text-white/60 mt-1">

            {product.collection}

          </p>

        </div>

        <div className="shrink-0 text-right">

          <p className="text-xs sm:text-sm lg:text-base text-white">

            ₹{price.toLocaleString("en-IN")}

          </p>

          {product.discountPrice != null &&
            product.discountPrice < product.price && (

              <p className="text-[10px] md:text-xs text-white/50 line-through">

                ₹{product.price.toLocaleString("en-IN")}

              </p>

          )}

        </div>

      </div>

      {/* Mobile Quick Add */}

      <button
        onClick={() => onQuickView(product)}
        aria-label="Add to cart"
        className="lg:hidden absolute right-3 bottom-20 w-9 h-9 bg-black/50 backdrop-blur-md text-white flex items-center justify-center"
      >

        <FiPlus size={20} />

      </button>

    </article>

  );
}