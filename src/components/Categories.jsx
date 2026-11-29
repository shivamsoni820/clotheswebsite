import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import categories from "../data/categories";

export default function Categories() {

  return (

    <section
      id="categories"
      className="w-full bg-[#1C1B17] text-[#F1EADC] py-8 md:py-12 lg:py-16"
    >

      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20">

        <div className="mb-8 md:mb-10">

          <p className="text-[10px] md:text-xs tracking-[4px] text-[#A9AD91] mb-3">
            CURATED FOR YOU
          </p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-normal">
            Shop by Category
          </h2>

          <p className="text-sm md:text-base text-[#A9A69C] mt-3">
            Find your fit. Define your style.
          </p>

        </div>

        {/* Category Grid */}

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">

          {categories.map((category) => (

            <Link
              key={category._id || category.id}
              to={`/products?category=${category.slug}`}
              className="group relative aspect-[3/4] overflow-hidden bg-[#303027]"
            >

              {/* Category Image */}

              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Gradient Overlay */}

              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/10 to-transparent pointer-events-none" />

              {/* Category Information */}

              <div className="absolute bottom-0 left-0 w-full p-3 sm:p-4 lg:p-6 flex items-end justify-between gap-2">

                <div className="min-w-0">

                  <h3 className="text-base sm:text-xl lg:text-2xl font-medium">

                    {category.name}

                  </h3>

                  <p className="text-xs sm:text-sm text-white/60 mt-1">

                    {category.total} Styles

                  </p>

                </div>

                {/* Arrow Icon */}

                <div className="shrink-0 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full border border-white/40 flex items-center justify-center group-hover:bg-[#F1EADC] group-hover:text-black transition-all duration-300">

                  <FiArrowUpRight size={18} />

                </div>

              </div>

            </Link>

          ))}

        </div>

      </div>

    </section>

  );
}