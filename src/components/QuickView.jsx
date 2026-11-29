import { useState, useEffect, useRef } from "react";

import {
  FiX,
  FiPlus,
  FiMinus,
  FiShoppingBag,
  FiTruck,
  FiRefreshCcw
} from "react-icons/fi";

export default function QuickView({
  product,
  onClose,
  onAddToCart
}) {

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState(
    product.colors?.[0]?.name || ""
  );

  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");

  const dialogRef = useRef(null);

  const price = product.discountPrice ?? product.price;

  const discount = product.discountPrice != null
    ? Math.round(
        ((product.price - price) / product.price) * 100
      )
    : 0;

  useEffect(() => {

    const dialog = dialogRef.current;

    dialog.showModal();

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {

      dialog.close();

      document.body.style.overflow = previousOverflow;

    };

  }, []);

  function handleAddToCart() {

    if (!selectedSize) {

      setError("Please select your size");
      return;

    }

    if (!selectedColor) {

      setError("Please select a color");
      return;

    }

    if (product.stock < quantity) {

      setError("Insufficient stock");
      return;

    }

    onAddToCart({
      product,
      size: selectedSize,
      color: selectedColor,
      quantity
    });

    onClose();

  }

  function increaseQuantity() {

    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }

  }

  function decreaseQuantity() {

    if (quantity > 1) {
      setQuantity(quantity - 1);
    }

  }

  return (

    <dialog
      ref={dialogRef}
      aria-labelledby="quick-view-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto w-[95%] max-w-[950px] max-h-[92dvh] overflow-y-auto bg-[#171717] text-[#F1EADC] border border-white/10 shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >

      <div className="relative">

        {/* Close Button */}

        <button
          onClick={onClose}
          aria-label="Close product popup"
          className="absolute top-3 right-3 z-30 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center hover:bg-white hover:text-black transition"
        >

          <FiX size={22} />

        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">

          {/* Product Images */}

          <div className="bg-[#292929]">

            <div className="relative aspect-[4/5] overflow-hidden">

              <img
                src={product.images[activeImage]}
                alt={`${product.name} - View ${activeImage + 1}`}
                className="w-full h-full object-cover object-top"
              />

              {product.isNewArrival && (

                <span className="absolute top-4 left-4 bg-black/40 backdrop-blur-md px-3 py-2 text-[10px] tracking-[2px]">

                  NEW DROP

                </span>

              )}

            </div>

            {/* Image Thumbnails */}

            <div className="flex gap-3 p-4 overflow-x-auto">

              {product.images.map((image, index) => (

                <button
                  key={index}
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show product image ${index + 1}`}
                  aria-pressed={activeImage === index}
                  className={`shrink-0 w-16 h-20 md:w-20 md:h-24 overflow-hidden border transition-all ${
                    activeImage === index
                      ? "border-[#F1EADC]"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >

                  <img
                    src={image}
                    alt={`${product.name} thumbnail ${index + 1}`}
                    className="w-full h-full object-cover object-top"
                  />

                </button>

              ))}

            </div>

          </div>

          {/* Product Information */}

          <div className="p-5 sm:p-7 lg:p-10">

            <p className="text-[10px] tracking-[3px] uppercase text-[#A9AD91] mb-3">

              {product.collection}

            </p>

            <h2
              id="quick-view-title"
              className="text-3xl lg:text-4xl font-normal tracking-tight"
            >

              {product.name}

            </h2>

            <p className="text-xs text-[#777777] mt-2">

              SKU: {product.sku}

            </p>

            {/* Price */}

            <div className="flex items-center flex-wrap gap-3 mt-5">

              <span className="text-2xl">

                ₹{price.toLocaleString("en-IN")}

              </span>

              {discount > 0 && (

                <>

                  <span className="text-sm text-[#888888] line-through">

                    ₹{product.price.toLocaleString("en-IN")}

                  </span>

                  <span className="bg-[#62654A] px-2 py-1 text-[10px]">

                    {discount}% OFF

                  </span>

                </>

              )}

            </div>

            <p className="text-[11px] text-[#888888] mt-2">

              Inclusive of all taxes

            </p>

            <p className="text-sm text-[#AAAAAA] leading-relaxed mt-5">

              {product.description}

            </p>

            {/* Color Selection */}

            <div className="border-t border-white/10 mt-6 pt-6">

              <h3 className="text-xs tracking-[2px] mb-4">

                COLOR:

                <span className="text-[#999999] ml-2">

                  {selectedColor}

                </span>

              </h3>

              <div className="flex gap-3 flex-wrap">

                {product.colors.map((color) => (

                  <button
                    key={color.name}
                    title={color.name}
                    aria-label={color.name}
                    aria-pressed={selectedColor === color.name}
                    onClick={() => {
                      setSelectedColor(color.name);
                      setError("");
                    }}
                    style={{
                      backgroundColor: color.code
                    }}
                    className={`w-8 h-8 rounded-full border transition-all ${
                      selectedColor === color.name
                        ? "ring-2 ring-[#F1EADC] ring-offset-2 ring-offset-[#171717]"
                        : "border-white/20 hover:scale-110"
                    }`}
                  />

                ))}

              </div>

            </div>

            {/* Size Selection */}

            <div className="mt-7">

              <h3 className="text-xs tracking-[2px] mb-4">

                SELECT SIZE

              </h3>

              <div className="flex flex-wrap gap-2">

                {product.sizes.map((size) => (

                  <button
                    key={size}
                    aria-pressed={selectedSize === size}
                    onClick={() => {
                      setSelectedSize(size);
                      setError("");
                    }}
                    className={`min-w-11 h-11 px-3 border text-sm transition-all ${
                      selectedSize === size
                        ? "bg-[#F1EADC] text-black border-[#F1EADC]"
                        : "border-white/20 text-[#AAAAAA] hover:border-white"
                    }`}
                  >

                    {size}

                  </button>

                ))}

              </div>

            </div>

            {/* Quantity */}

            <div className="mt-7">

              <h3 className="text-xs tracking-[2px] mb-4">

                QUANTITY

              </h3>

              <div className="flex items-center justify-between w-32 h-11 border border-white/20">

                <button
                  onClick={decreaseQuantity}
                  disabled={quantity === 1}
                  aria-label="Decrease quantity"
                  className="w-10 h-full flex items-center justify-center hover:bg-white/10 disabled:opacity-30"
                >

                  <FiMinus size={16} />

                </button>

                <span className="text-sm">

                  {quantity}

                </span>

                <button
                  onClick={increaseQuantity}
                  disabled={quantity >= product.stock}
                  aria-label="Increase quantity"
                  className="w-10 h-full flex items-center justify-center hover:bg-white/10 disabled:opacity-30"
                >

                  <FiPlus size={16} />

                </button>

              </div>

            </div>

            {/* Stock Status */}

            <div className="flex items-center gap-2 mt-5">

              <span
                className={`w-2 h-2 rounded-full ${
                  product.stock > 0
                    ? "bg-green-500"
                    : "bg-red-500"
                }`}
              />

              <p className="text-xs text-[#AAAAAA]">

                {product.stock > 0
                  ? "In Stock — Ready to ship"
                  : "Out of Stock"}

              </p>

            </div>

            {/* Validation Error */}

            {error && (

              <p
                role="alert"
                className="text-red-400 text-xs mt-4"
              >

                {error}

              </p>

            )}

            {/* Add To Cart */}

            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="w-full mt-5 bg-[#F1EADC] text-[#171717] py-4 px-3 flex items-center justify-center gap-3 text-xs font-medium tracking-wider hover:bg-white transition disabled:opacity-40 disabled:cursor-not-allowed"
            >

              <FiShoppingBag size={18} />

              {product.stock === 0
                ? "OUT OF STOCK"
                : `ADD TO BAG — ₹${(
                    price * quantity
                  ).toLocaleString("en-IN")}`}

            </button>

            {/* Delivery Information */}

            <div className="mt-7 pt-5 border-t border-white/10 flex flex-col gap-4">

              <div className="flex items-center gap-3">

                <FiTruck size={18} />

                <p className="text-xs text-[#AAAAAA]">

                  Free shipping above ₹1,999

                </p>

              </div>

              <div className="flex items-center gap-3">

                <FiRefreshCcw size={17} />

                <p className="text-xs text-[#AAAAAA]">

                  Easy 7-day returns

                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </dialog>

  );
}