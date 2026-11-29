import { useState, useRef } from "react";

import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight
} from "react-icons/fi";

import { toast } from "sonner";

import products from "../data/products";

import ProductCard from "./ProductCard";
import QuickView from "./QuickView";

import useCart from "../hooks/useCart";
import useWishlist from "../hooks/useWishlist";

export default function NewArrivals() {

  const sliderRef = useRef(null);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [progress, setProgress] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const { addToCart } = useCart();

  const {
    toggleWishlist,
    isWishlisted
  } = useWishlist();

  const newArrivals = products.filter(
    (product) =>
      product.isNewArrival && product.status
  );

  function handleWishlist(product) {

    const alreadySaved = isWishlisted(product._id);

    toggleWishlist(product);

    if (alreadySaved) {
      toast.success("Removed from wishlist");
    } else {
      toast.success("Added to wishlist");
    }

  }

  function handleAddToCart(item) {

    const added = addToCart(item);

    if (added) {

      toast.success("Product added to your bag");

      return true;

    } else {

      toast.error("Unable to add product. Check available stock.");

      return false;

    }

  }

  function slide(direction) {

    const slider = sliderRef.current;

    if (!slider) return;

    const card = slider.firstElementChild;

    if (!card) return;

    const gap = parseFloat(
      getComputedStyle(slider).columnGap
    ) || 0;

    const distance = card.offsetWidth + gap;

    slider.scrollBy({
      left: direction * distance,
      behavior: "smooth"
    });

  }

  function handleScroll() {

    const slider = sliderRef.current;

    if (!slider) return;

    const maxScroll =
      slider.scrollWidth - slider.clientWidth;

    setProgress(
      maxScroll > 0
        ? (slider.scrollLeft / maxScroll) * 100
        : 0
    );

  }

  function handleViewAll() {

    if (sliderRef.current) {
      sliderRef.current.scrollLeft = 0;
    }

    setShowAll((prev) => !prev);
    setProgress(0);

  }

  return (

    <section
      id="new-arrivals"
      className="w-full bg-[#1C1B17] text-[#F1EADC] py-10 md:py-14 lg:py-16"
    >

      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-20">

        {/* Section Header */}

        <div className="flex items-center justify-between gap-3 mb-5">

          <p className="text-[10px] md:text-xs tracking-[3px] text-[#A9AD91]">

            01 / THE LATEST DROP

          </p>

          <p className="hidden sm:block text-[10px] tracking-[2px] text-white/40">

            URBANX — COLLECTION

          </p>

        </div>

        <div className="flex flex-wrap items-end justify-between gap-4 mb-7 md:mb-10">

          <div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight">

              New Arrivals

            </h2>

            <p className="text-xs sm:text-sm md:text-base text-[#A9A69C] mt-3">

              Elevated essentials. Uncompromising quality.

            </p>

          </div>

          <button
            onClick={handleViewAll}
            className="group flex items-center gap-2 text-xs tracking-wider border-b border-white/30 pb-2 hover:border-white transition"
          >

            {showAll ? "SHOW SLIDER" : "EXPLORE ALL"}

            <FiArrowUpRight
              size={17}
              className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            />

          </button>

        </div>

        {/* Collection Information */}

        <div className="flex items-center justify-between border-t border-white/15 py-4">

          <p className="text-[10px] md:text-xs tracking-[2px] text-[#AAAAAA]">

            CURATED FOR THE MODERN MAN

          </p>

          <p className="text-xs text-[#AAAAAA]">

            {String(newArrivals.length).padStart(2, "0")} PRODUCTS

          </p>

        </div>

        {/* Product Cards */}

        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className={
            showAll

              ? "grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4"

              : "grid grid-flow-col auto-cols-[calc((100%_-_12px)/2)] md:auto-cols-[calc((100%_-_32px)/3)] xl:auto-cols-[calc((100%_-_48px)/4)] gap-3 md:gap-4 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          }
        >

          {newArrivals.map((product) => (

            <div
              key={product._id}
              className="min-w-0 snap-start"
            >

              <ProductCard

                product={product}

                onQuickView={setSelectedProduct}

                onWishlist={handleWishlist}

                isWishlisted={
                  isWishlisted(product._id)
                }

              />

            </div>

          ))}

        </div>

        {/* Empty State */}

        {newArrivals.length === 0 && (

          <div className="py-16 text-center text-white/50">

            No new arrivals available.

          </div>

        )}

        {/* Slider Navigation */}

        {!showAll && newArrivals.length > 0 && (

          <div className="flex items-center justify-between gap-5 mt-7">

            <div className="flex items-center gap-4 flex-1">

              <span className="text-xs text-white/50 whitespace-nowrap">

                01 / {String(newArrivals.length).padStart(2, "0")}

              </span>

              <div className="relative flex-1 max-w-[350px] h-[2px] bg-white/15">

                <div
                  className="absolute top-0 h-full w-1/3 bg-[#F1EADC] transition-all duration-300"
                  style={{
                    left: `${progress * (2 / 3)}%`
                  }}
                />

              </div>

            </div>

            <div className="flex items-center gap-2">

              <button
                onClick={() => slide(-1)}
                aria-label="Previous products"
                className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#F1EADC] hover:text-black transition-all duration-300"
              >

                <FiArrowLeft size={19} />

              </button>

              <button
                onClick={() => slide(1)}
                aria-label="Next products"
                className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#F1EADC] hover:text-black transition-all duration-300"
              >

                <FiArrowRight size={19} />

              </button>

            </div>

          </div>

        )}

      </div>

      {/* Product Popup */}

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