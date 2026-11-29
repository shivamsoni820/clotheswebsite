import { Link } from "react-router-dom";

import {
  FiArrowUpRight,
  FiTruck,
  FiTag,
  FiShield
} from "react-icons/fi";

import products from "../data/products";
import ProductImage from "./ProductImage";

export default function Offers() {

  const saleProducts = products.filter(
    (product) =>
      product.status &&
      product.discountPrice != null &&
      product.discountPrice < product.price
  );

  function getDiscount(product) {

    return Math.round(
      ((product.price - product.discountPrice) /
        product.price) * 100
    );

  }

  const featuredProduct = [...saleProducts].sort(
    (a, b) => getDiscount(b) - getDiscount(a)
  )[0];

  const maxDiscount = featuredProduct
    ? getDiscount(featuredProduct)
    : 0;

  const offers = [
    {
      id: 1,
      label: "DELIVERY PRIVILEGE",
      title: "Free Shipping",
      description: "Complimentary shipping on orders above ₹1,999.",
      button: "SHOP NOW",
      icon: FiTruck,
      link: "/products"
    },
    {
      id: 2,
      label: "CURATED DEALS",
      title: "The Sale Edit",
      description: `${saleProducts.length} exclusive styles at exceptional prices.`,
      button: "EXPLORE OFFERS",
      icon: FiTag,
      link: "/products?type=sale"
    }
  ];

  return (

    <section
      id="offers"
      className="w-full bg-[#1C1B17] text-[#F1EADC] py-10 md:py-14 lg:py-16"
    >

      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-20">

        {/* Section Header */}

        <div className="flex items-center justify-between gap-3 mb-5">

          <p className="text-[10px] md:text-xs tracking-[3px] text-[#A9AD91]">

            02 / EXCLUSIVE PRIVILEGES

          </p>

          <p className="hidden sm:block text-[10px] tracking-[2px] text-white/40">

            URBANX — EXCLUSIVE EDIT

          </p>

        </div>

        <div className="mb-8 md:mb-10">

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight">

            Exceptional style.

            <span className="block text-[#A9AD91]">

              Better prices.

            </span>

          </h2>

          <p className="text-sm md:text-base text-[#A9A69C] mt-4">

            Discover exclusive offers on your favorite essentials.

          </p>

        </div>

        {/* Offers Grid */}

        <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-3 md:gap-5">

          {/* Main Sale Banner */}

          {featuredProduct && (

            <div className="group relative min-h-[400px] md:min-h-[450px] overflow-hidden bg-[#303027] flex items-center">

              {/* Product Image */}

              <div className="absolute top-0 right-0 w-[65%] h-full transition-transform duration-700 group-hover:scale-105">

                <ProductImage
                  src={featuredProduct.images[0]}
                  alt={featuredProduct.name}
                />

              </div>

              {/* Cinematic Overlay */}

              <div className="absolute inset-0 bg-linear-to-r from-[#25251F] via-[#25251F]/85 to-transparent pointer-events-none" />

              <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent pointer-events-none" />

              {/* Offer Information */}

              <div className="relative z-10 w-full p-6 sm:p-10 lg:p-12">

                <p className="text-[10px] md:text-xs tracking-[4px] text-[#BFC2A8] mb-5">

                  THE SEASON EDIT

                </p>

                <p className="text-xl md:text-2xl font-light">

                  UP TO

                </p>

                <h3 className="text-6xl sm:text-7xl xl:text-8xl font-light leading-none tracking-tight mt-2">

                  {maxDiscount}%

                </h3>

                <p className="text-3xl md:text-4xl tracking-[4px] mt-2">

                  OFF

                </p>

                <p className="max-w-[230px] text-sm text-white/60 leading-relaxed mt-5">

                  Elevated essentials at exceptional prices.

                  Discover the selected styles.

                </p>

                <Link
                  to="/products?type=sale"
                  className="inline-flex items-center gap-5 bg-[#F1EADC] text-[#171717] px-5 sm:px-7 py-4 mt-7 text-xs font-medium tracking-wider hover:bg-white transition-colors"
                >

                  SHOP THE SALE

                  <FiArrowUpRight size={18} />

                </Link>

                <p className="text-[10px] text-white/40 mt-4">

                  On selected products only.

                </p>

              </div>

            </div>

          )}

          {/* Secondary Offers */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 md:gap-5">

            {offers.map((offer) => {

              const Icon = offer.icon;

              return (

                <div
                  key={offer.id}
                  className="group relative overflow-hidden bg-[#292923] border border-white/10 p-6 md:p-8 flex flex-col justify-center"
                >

                  {/* Background Icon */}

                  <Icon
                    size={160}
                    className="absolute -right-7 -bottom-10 text-white/[0.035] rotate-[-15deg] group-hover:rotate-0 transition-transform duration-700 pointer-events-none"
                  />

                  <div className="relative z-10">

                    <div className="flex items-center gap-3 mb-4">

                      <Icon
                        size={20}
                        className="text-[#A9AD91]"
                      />

                      <p className="text-[10px] tracking-[3px] text-[#A9AD91]">

                        {offer.label}

                      </p>

                    </div>

                    <h3 className="text-2xl md:text-3xl font-normal">

                      {offer.title}

                    </h3>

                    <p className="text-sm text-white/50 leading-relaxed mt-3">

                      {offer.description}

                    </p>

                    <Link
                      to={offer.link}
                      className="inline-flex items-center gap-3 text-xs tracking-wider mt-5 border-b border-white/30 pb-2 hover:border-white transition"
                    >

                      {offer.button}

                      <FiArrowUpRight
                        size={16}
                        className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                      />

                    </Link>

                  </div>

                </div>

              );

            })}

          </div>

        </div>

        {/* Bottom Brand Message */}

        <div className="border-t border-white/10 mt-8 pt-5 flex items-center justify-center gap-3">

          <FiShield
            size={19}
            className="text-[#A9AD91] shrink-0"
          />

          <p className="text-[10px] sm:text-xs tracking-[2px] text-white/50 text-center">

            PREMIUM FASHION. EXCEPTIONAL VALUE.

          </p>

        </div>

      </div>

    </section>

  );

}