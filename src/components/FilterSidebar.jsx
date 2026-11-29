import { FiSearch, FiSliders, FiX } from "react-icons/fi";
import categories from "../data/categories";

export default function FilterSidebar({
  filters,
  setFilters,
  onReset,
  onClose
}) {

  const sizes = ["S", "M", "L", "XL", "XXL"];

  const tags = [
    "Modern",
    "Minimalist",
    "Casual",
    "Luxury",
    "Streetwear"
  ];

  const colors = [
    { name: "Black", code: "#171717" },
    { name: "White", code: "#FFFFFF" },
    { name: "Cream", code: "#F1EADC" },
    { name: "Beige", code: "#D9CCB6" },
    { name: "Brown", code: "#654432" },
    { name: "Navy", code: "#202B39" },
    { name: "Grey", code: "#777777" },
    { name: "Blue", code: "#7893A5" }
  ];

  function updateFilter(name, value) {

    setFilters((prev) => ({
      ...prev,
      [name]: value
    }));

  }

  function toggleFilter(name, value) {

    setFilters((prev) => ({

      ...prev,

      [name]: prev[name].includes(value)
        ? prev[name].filter((item) => item !== value)
        : [...prev[name], value]

    }));

  }

  return (

    <aside className="w-full bg-[#171717] text-[#F1EADC] p-5 lg:p-6">

      {/* Filter Heading */}

      <div className="flex items-center justify-between mb-8">

        <div className="flex items-center gap-3">

          <FiSliders size={17} />

          <h2 className="text-base font-medium">
            Filters
          </h2>

        </div>

        <div className="flex items-center gap-3">

          <button
            onClick={onReset}
            className="text-xs text-[#999999] hover:text-white transition"
          >
            Clear All
          </button>

          {onClose && (

            <button
              onClick={onClose}
              aria-label="Close filters"
              className="lg:hidden"
            >
              <FiX size={22} />
            </button>

          )}

        </div>

      </div>

      {/* Search */}

      <div className="relative mb-8">

        <FiSearch
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[#888888]"
        />

        <input
          type="text"
          value={filters.search}
          onChange={(e) =>
            updateFilter("search", e.target.value)
          }
          placeholder="Search products..."
          aria-label="Search products"
          className="w-full bg-[#1C1C1C] border border-[#333333] py-3 pl-10 pr-3 text-sm outline-none focus:border-[#888888] transition"
        />

      </div>

      {/* Categories */}

      <div className="pb-7 border-b border-[#303030]">

        <h3 className="text-[10px] tracking-[2px] text-[#888888] mb-5">
          CATEGORIES
        </h3>

        <div className="flex flex-col gap-3">

          <button
            onClick={() => updateFilter("category", "all")}
            className={`flex items-center gap-3 text-sm text-left ${
              filters.category === "all"
                ? "text-white"
                : "text-[#999999] hover:text-white"
            }`}
          >

            <span className={`w-1.5 h-1.5 rounded-full ${
              filters.category === "all"
                ? "bg-white"
                : "bg-transparent"
            }`} />

            All Products

          </button>

          {categories.map((category) => (

            <button
              key={category._id || category.id}
              onClick={() =>
                updateFilter("category", category.slug)
              }
              className={`flex items-center gap-3 text-sm text-left transition ${
                filters.category === category.slug
                  ? "text-white"
                  : "text-[#999999] hover:text-white"
              }`}
            >

              <span className={`w-1.5 h-1.5 rounded-full ${
                filters.category === category.slug
                  ? "bg-white"
                  : "bg-transparent"
              }`} />

              {category.name}

            </button>

          ))}

        </div>

      </div>

      {/* Price Filter */}

      <div className="py-7 border-b border-[#303030]">

        <h3 className="text-[10px] tracking-[2px] text-[#888888] mb-5">
          PRICE RANGE
        </h3>

        <input
          type="range"
          min={0}
          max={5000}
          step={100}
          value={filters.maxPrice}
          onChange={(e) =>
            updateFilter("maxPrice", Number(e.target.value))
          }
          aria-label="Maximum price"
          className="w-full h-1 accent-[#F1EADC] cursor-pointer"
        />

        <div className="grid grid-cols-2 gap-3 mt-5">

          <input
            type="number"
            min={0}
            max={filters.maxPrice}
            value={filters.minPrice}
            onChange={(e) =>
              updateFilter(
                "minPrice",
                Math.max(
                  0,
                  Math.min(
                    Number(e.target.value),
                    filters.maxPrice
                  )
                )
              )
            }
            aria-label="Minimum price"
            className="w-full min-w-0 bg-[#202020] border border-[#333333] p-3 text-xs outline-none"
          />

          <div className="bg-[#202020] border border-[#333333] p-3 text-xs text-center">

            ₹{filters.maxPrice.toLocaleString("en-IN")}

          </div>

        </div>

      </div>

      {/* Sizes */}

      <div className="py-7 border-b border-[#303030]">

        <h3 className="text-[10px] tracking-[2px] text-[#888888] mb-5">
          SIZE
        </h3>

        <div className="flex flex-wrap gap-2">

          {sizes.map((size) => (

            <button
              key={size}
              onClick={() =>
                toggleFilter("sizes", size)
              }
              aria-pressed={filters.sizes.includes(size)}
              className={`min-w-10 h-10 px-2 text-xs border transition-all ${
                filters.sizes.includes(size)
                  ? "bg-[#F1EADC] text-black border-[#F1EADC]"
                  : "border-[#353535] text-[#AAAAAA] hover:border-white"
              }`}
            >

              {size}

            </button>

          ))}

        </div>

      </div>

      {/* Colors */}

      <div className="py-7 border-b border-[#303030]">

        <h3 className="text-[10px] tracking-[2px] text-[#888888] mb-5">
          COLORS
        </h3>

        <div className="flex flex-wrap gap-3">

          {colors.map((color) => (

            <button
              key={color.name}
              title={color.name}
              aria-label={color.name}
              aria-pressed={filters.colors.includes(color.name)}
              onClick={() =>
                toggleFilter("colors", color.name)
              }
              style={{
                backgroundColor: color.code
              }}
              className={`w-7 h-7 rounded-full border transition-all ${
                filters.colors.includes(color.name)
                  ? "ring-2 ring-white ring-offset-2 ring-offset-[#171717] scale-105"
                  : "border-[#555555] hover:scale-110"
              }`}
            />

          ))}

        </div>

      </div>

      {/* Style Tags */}

      <div className="pt-7">

        <h3 className="text-[10px] tracking-[2px] text-[#888888] mb-5">
          STYLE
        </h3>

        <div className="flex flex-wrap gap-2">

          {tags.map((tag) => (

            <button
              key={tag}
              onClick={() =>
                toggleFilter("tags", tag)
              }
              aria-pressed={filters.tags.includes(tag)}
              className={`px-3 py-2 text-xs border transition ${
                filters.tags.includes(tag)
                  ? "bg-[#F1EADC] text-black border-[#F1EADC]"
                  : "bg-[#202020] border-[#333333] text-[#999999] hover:text-white"
              }`}
            >

              {tag}

            </button>

          ))}

        </div>

      </div>

    </aside>

  );
}