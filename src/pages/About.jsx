import { Link } from "react-router-dom";

import {
  FiArrowUpRight,
  FiLayers,
  FiTarget,
  FiAward,
  FiCompass
} from "react-icons/fi";

const values = [
  {
    id: 1,
    number: "01",
    title: "Premium Design",
    description:
      "Thoughtful silhouettes, refined details and a contemporary approach to everyday fashion.",
    icon: FiAward
  },
  {
    id: 2,
    number: "02",
    title: "Individual Identity",
    description:
      "Fashion should reflect who you are, not simply follow what everyone else is wearing.",
    icon: FiTarget
  },
  {
    id: 3,
    number: "03",
    title: "Timeless Essentials",
    description:
      "Versatile pieces designed to complement your lifestyle beyond seasonal trends.",
    icon: FiLayers
  },
  {
    id: 4,
    number: "04",
    title: "Modern Culture",
    description:
      "Inspired by urban lifestyles, creative expression and the energy of a new generation.",
    icon: FiCompass
  }
];

export default function About() {

  return (

    <div className="w-full bg-[#1C1B17] text-[#F1EADC]">

      {/* Hero Section */}

      <section className="relative overflow-hidden">

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#414333,transparent_70%)] pointer-events-none" />

        <div className="relative max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-16 py-16 md:py-24 text-center">

          <p className="text-[10px] md:text-xs tracking-[5px] text-[#A9AD91] mb-6">
            URBANX / OUR STORY
          </p>

          <h1 className="text-[clamp(42px,7vw,110px)] leading-[1.05] tracking-[-0.05em] font-normal">

            Not just fashion.

            <span className="block text-[#A9AD91]">
              A way of life.
            </span>

          </h1>

          <p className="max-w-xl mx-auto text-sm md:text-base text-[#B5B1A7] leading-relaxed mt-7">

            Designed for individuals who challenge the ordinary,
            embrace their individuality and define their own style.

          </p>

          <Link
            to="/products"
            className="inline-flex items-center gap-5 bg-[#F1EADC] text-[#171717] px-7 py-4 mt-8 text-xs tracking-wider hover:bg-white transition"
          >

            EXPLORE URBANX

            <FiArrowUpRight size={18} />

          </Link>

        </div>

      </section>

      {/* Editorial Image Gallery */}

      <section className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-16">

        <div className="grid grid-cols-3 gap-2 md:gap-4">

          {[
            {
              image: "/images/products/jetsetter/front.png",
              title: "EXPRESSION"
            },
            {
              image: "/images/products/midnight/front.png",
              title: "CONFIDENCE"
            },
            {
              image: "/images/products/concrete/front.png",
              title: "IDENTITY"
            }
          ].map((item) => (

            <div
              key={item.title}
              className="group relative aspect-[3/4] md:aspect-square overflow-hidden bg-[#292929]"
            >

              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />

              <p className="absolute bottom-3 md:bottom-6 left-0 w-full text-center text-[8px] sm:text-xs md:text-sm tracking-wider md:tracking-[4px]">

                {item.title}

              </p>

            </div>

          ))}

        </div>

        <div className="flex justify-between gap-3 py-4 border-b border-white/10">

          <p className="text-[10px] tracking-[2px] text-white/40">
            URBANX — THE MODERN EDIT
          </p>

          <p className="text-[10px] tracking-[2px] text-white/40">
            01 / 03
          </p>

        </div>

      </section>

      {/* Brand Story */}

      <section className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-16 py-12 md:py-20">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">

          {/* Image */}

          <div className="group relative aspect-[4/5] md:aspect-[5/4] lg:aspect-[4/5] max-h-[620px] overflow-hidden bg-[#303027]">

            <img
              src="/images/products/urban-zen/front.png"
              alt="URBANX contemporary menswear collection"
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent" />

            <div className="absolute bottom-6 left-6">

              <p className="text-xs tracking-[4px]">
                URBANX
              </p>

              <p className="text-xs text-white/60 mt-2">
                Beyond the ordinary.
              </p>

            </div>

          </div>

          {/* Brand Content */}

          <div>

            <p className="text-xs tracking-[4px] text-[#A9AD91] mb-5">
              01 / WHO WE ARE
            </p>

            <h2 className="text-4xl md:text-5xl xl:text-6xl leading-[1.1] tracking-tight">

              Built for the

              <span className="block text-[#A9AD91]">
                modern generation.
              </span>

            </h2>

            <p className="text-sm md:text-base text-[#B5B1A7] leading-relaxed mt-7">

              URBANX is a contemporary fashion brand concept
              inspired by the streets, modern culture and
              the freedom of self-expression.

            </p>

            <p className="text-sm md:text-base text-[#B5B1A7] leading-relaxed mt-5">

              Our approach brings together premium aesthetics,
              relaxed silhouettes and versatile essentials.
              Every collection is designed around the idea
              that personal style should feel effortless.

            </p>

            <p className="text-sm md:text-base text-[#B5B1A7] leading-relaxed mt-5">

              From statement streetwear to everyday essentials,
              URBANX represents confidence, individuality
              and a modern way of dressing.

            </p>

            <Link
              to="/products"
              className="inline-flex items-center gap-4 border-b border-white/30 pb-3 mt-8 text-xs tracking-wider hover:border-white transition"
            >

              DISCOVER OUR COLLECTION

              <FiArrowUpRight size={18} />

            </Link>

          </div>

        </div>

      </section>

      {/* Brand Philosophy */}

      <section className="bg-[#25251F] py-12 md:py-20">

        <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-16">

          <div className="text-center mb-10 md:mb-14">

            <p className="text-xs tracking-[4px] text-[#A9AD91] mb-4">
              02 / OUR PHILOSOPHY
            </p>

            <h2 className="text-4xl md:text-5xl tracking-tight">
              Made with purpose.
            </h2>

            <p className="text-sm text-[#A9A69C] mt-4">
              The ideas that define everything we create.
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">

            {values.map((value) => {

              const Icon = value.icon;

              return (

                <div
                  key={value.id}
                  className="group relative overflow-hidden bg-[#303027] border border-white/10 p-6 md:p-8 hover:border-[#A9AD91]/50 transition-all duration-500"
                >

                  <div className="flex items-center justify-between mb-10">

                    <Icon
                      size={30}
                      className="text-[#A9AD91]"
                    />

                    <span className="text-xs text-white/30">
                      {value.number}
                    </span>

                  </div>

                  <h3 className="text-xl md:text-2xl mb-4">

                    {value.title}

                  </h3>

                  <p className="text-sm text-[#B5B1A7] leading-relaxed">

                    {value.description}

                  </p>

                  <Icon
                    size={140}
                    className="absolute -bottom-10 -right-8 text-white/[0.025] group-hover:rotate-12 transition-transform duration-500 pointer-events-none"
                  />

                </div>

              );

            })}

          </div>

        </div>

      </section>

      {/* Vision and Mission */}

      <section className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-16 py-12 md:py-20">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div className="border border-white/15 p-7 md:p-10">

            <p className="text-xs tracking-[3px] text-[#A9AD91] mb-5">
              03 / OUR VISION
            </p>

            <h2 className="text-3xl md:text-4xl mb-5">
              Redefining everyday fashion.
            </h2>

            <p className="text-sm md:text-base text-[#B5B1A7] leading-relaxed">

              Our vision is to create a fashion identity
              where modern design and individual expression
              come together, making contemporary style
              accessible to the new generation.

            </p>

          </div>

          <div className="border border-white/15 p-7 md:p-10">

            <p className="text-xs tracking-[3px] text-[#A9AD91] mb-5">
              04 / OUR MISSION
            </p>

            <h2 className="text-3xl md:text-4xl mb-5">
              Confidence in every fit.
            </h2>

            <p className="text-sm md:text-base text-[#B5B1A7] leading-relaxed">

              Our mission is to bring together thoughtful
              design, versatile clothing and an effortless
              shopping experience that encourages people
              to express their authentic style.

            </p>

          </div>

        </div>

      </section>

      {/* Brand Statement */}

      <section className="relative overflow-hidden bg-[#303027] px-5 py-16 md:py-24 text-center">

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#62654A50,transparent_70%)] pointer-events-none" />

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">

          <span className="text-[23vw] font-bold tracking-tight text-white/[0.025]">

            URBANX

          </span>

        </div>

        <div className="relative">

          <p className="text-xs tracking-[5px] text-[#A9AD91] mb-5">
            THE URBANX MOVEMENT
          </p>

          <h2 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight">

            Wear your identity.

          </h2>

          <p className="text-sm md:text-base text-[#B5B1A7] mt-5">

            Be original. Be confident. Be URBANX.

          </p>

          <Link
            to="/products"
            className="inline-flex items-center gap-5 bg-[#F1EADC] text-[#171717] px-7 py-4 mt-8 text-xs tracking-wider hover:bg-white transition"
          >

            EXPLORE THE COLLECTION

            <FiArrowUpRight size={18} />

          </Link>

        </div>

      </section>

    </div>

  );

}