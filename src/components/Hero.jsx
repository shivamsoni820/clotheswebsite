import { useState, useEffect } from "react";

import {
  FiArrowUpRight,
  FiArrowLeft,
  FiArrowRight,
  FiChevronUp,
  FiChevronDown
} from "react-icons/fi";

import Product3D from "./Product3D";
import heroProducts from "../data/heroProducts";

export default function Hero() {

  const [activeIndex, setActiveIndex] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);

  const product = heroProducts[activeIndex];

  function nextColor() {

    setActiveIndex((prev) =>
      (prev + 1) % heroProducts.length
    );

  }

  function prevColor() {

    setActiveIndex((prev) =>
      (prev - 1 + heroProducts.length) %
      heroProducts.length
    );

  }

  useEffect(() => {

    if (isInteracting) return;

    const timer = setTimeout(() => {

      setActiveIndex((prev) =>
        (prev + 1) % heroProducts.length
      );

    }, 3000);

    return () => clearTimeout(timer);

  }, [activeIndex, isInteracting]);

  return (

    <section className="relative w-full overflow-hidden bg-[#1C1B17] text-[#F1EADC]">

      {/* Dynamic Background */}

      <div
        className="absolute inset-0 transition-colors duration-1000"
        style={{
          backgroundColor: product.background
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(
              ellipse at 66% 55%,
              transparent 0%,
              #1C1B1780 45%,
              #1C1B17 100%
            )
          `
        }}
      />

      {/* Cinematic Spotlight */}

      <div className="absolute -top-48 left-[24%] w-[180px] h-[850px] bg-[#F5E2C0]/20 blur-[75px] rotate-[25deg] pointer-events-none" />

      <div className="absolute bottom-0 left-0 w-full h-36 bg-gradient-to-t from-[#1C1B17] to-transparent pointer-events-none" />

      {/* Main Container */}

      <div className="relative max-w-[1800px] mx-auto min-h-[650px] lg:min-h-[calc(100svh-110px)] flex flex-col lg:flex-row items-center px-6 md:px-12 lg:px-[6.4%]">

        {/* Left Content */}

        <div className="relative z-20 w-full lg:w-[44%] pt-12 lg:pt-0 lg:pb-12">

          <p className="text-[11px] md:text-[12px] tracking-[5px] text-[#D9D3C7] mb-6">

            SPRING '25 COLLECTION

          </p>

          <h1 className="font-normal text-[clamp(36px,5.25vw,90px)] leading-[1.03] tracking-[-0.045em]">

            MODERN

            <span className="block">
              ESSENTIALS
            </span>

          </h1>

          <p className="mt-4 text-[14px] md:text-[16px] text-[#C9C4B9] leading-[1.6] tracking-wide">

            Refined fits. Everyday versatility.

            <br />

            Designed for the new generation.

          </p>

          {/* Buttons */}

          <div className="flex flex-wrap gap-4 mt-7">

            <a
              href="/products"
              className="bg-[#F1EADC] text-[#1C1B17] rounded-lg px-6 py-3 flex items-center gap-2 text-sm font-medium hover:bg-white transition-colors"
            >

              Shop Collection

              <FiArrowUpRight size={16} />

            </a>

            <a
              href="/collections"
              className="border border-[#B8B4A8] rounded-lg px-6 py-3 text-sm hover:bg-white/10 transition-colors"
            >

              Explore Looks

            </a>

          </div>

        </div>

        {/* Right Section */}

        <div className="relative w-full lg:w-[56%] lg:pr-12">

          {/* Cinematic Glowing Arc */}

          <div className="absolute top-[5%] left-[-5%] w-[90%] aspect-square pointer-events-none">

            <svg
              viewBox="0 0 600 600"
              className="w-full h-full overflow-visible"
            >

              <defs>

                <linearGradient
                  id="arcGradient"
                  x1="0%"
                  y1="100%"
                  x2="100%"
                  y2="0%"
                >

                  <stop
                    offset="0%"
                    stopColor="#F1EADC"
                    stopOpacity="0"
                  />

                  <stop
                    offset="45%"
                    stopColor="#FFF1D6"
                    stopOpacity="1"
                  />

                  <stop
                    offset="100%"
                    stopColor="#F1EADC"
                    stopOpacity="0"
                  />

                </linearGradient>

              </defs>

              <path
                d="M 25 310 A 280 280 0 0 1 340 25"
                fill="none"
                stroke="url(#arcGradient)"
                strokeWidth="2"
                style={{
                  filter: "drop-shadow(0 0 8px #F1EADC)"
                }}
              />

            </svg>

          </div>

          {/* Floor Glow */}

          <div className="absolute bottom-[5%] left-[8%] w-[85%] h-16 bg-[#D1C3A5]/15 rounded-[100%] blur-2xl pointer-events-none" />

          {/* Real 3D Model */}

          <div
            className="relative z-10"
            onPointerDown={() => setIsInteracting(true)}
            onPointerUp={() => setIsInteracting(false)}
            onPointerCancel={() => setIsInteracting(false)}
            onPointerLeave={() => setIsInteracting(false)}
          >

            <Product3D color={product.color} />

          </div>

          {/* Color Thumbnails */}

          <div className="relative lg:absolute lg:-right-5 lg:top-1/2 lg:-translate-y-1/2 z-30 flex flex-row lg:flex-col justify-center items-center gap-3 pb-24 lg:pb-0">

            <button
              onClick={prevColor}
              aria-label="Previous color"
              className="hidden lg:block text-white/60 hover:text-white cursor-pointer mb-2"
            >

              <FiChevronUp size={22} />

            </button>

            {heroProducts.map((item, index) => (

              <button
                key={item.id}
                onClick={() => setActiveIndex(index)}
                aria-label={item.name}
                aria-pressed={activeIndex === index}
                className={`w-[58px] h-[62px] xl:w-[65px] xl:h-[70px] rounded-xl border p-1.5 overflow-hidden cursor-pointer transition-all duration-300 ${
                  activeIndex === index
                    ? "border-[#F1EADC] bg-white/10 shadow-[0_0_15px_#F1EADC55]"
                    : "border-white/20 bg-black/10 hover:border-white/60"
                }`}
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-contain rounded-md"
                />

              </button>

            ))}

            <button
              onClick={nextColor}
              aria-label="Next color"
              className="hidden lg:block text-white/60 hover:text-white cursor-pointer mt-2"
            >

              <FiChevronDown size={22} />

            </button>

          </div>

        </div>

        {/* Bottom Left Progress */}

        <div className="absolute bottom-8 lg:bottom-12 left-6 md:left-12 lg:left-[6.4%] z-30 flex items-center gap-4">

          <p className="text-sm whitespace-nowrap">

            {String(activeIndex + 1).padStart(2, "0")}

            <span className="text-white/40">

              {" / "}

              {String(heroProducts.length).padStart(2, "0")}

            </span>

          </p>

          <div className="w-24 md:w-40 h-[2px] bg-white/20">

            <div
              className="h-full bg-[#F1EADC] transition-all duration-700"
              style={{
                width: `${((activeIndex + 1) / heroProducts.length) * 100}%`
              }}
            />

          </div>

        </div>

        {/* Bottom Right Navigation */}

        <div className="absolute bottom-6 lg:bottom-10 right-6 lg:right-[3%] flex items-center gap-3 z-30">

          <button
            onClick={prevColor}
            aria-label="Previous variant"
            className="w-11 h-11 rounded-full border border-white/25 flex items-center justify-center hover:bg-white/10 cursor-pointer transition"
          >

            <FiArrowLeft size={19} />

          </button>

          <button
            onClick={nextColor}
            aria-label="Next variant"
            className="w-11 h-11 rounded-full border border-white/25 flex items-center justify-center hover:bg-white/10 cursor-pointer transition"
          >

            <FiArrowRight size={19} />

          </button>

        </div>

      </div>

    </section>

  );
}