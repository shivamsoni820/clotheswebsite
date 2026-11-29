import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import {
  FiSliders,
  FiX,
  FiShoppingBag
} from "react-icons/fi";

import { toast } from "sonner";

import products from "../data/products";
import categories from "../data/categories";

import FilterSidebar from "../components/FilterSidebar";
import MobileFilter from "../components/MobileFilter";
import ProductCard from "../components/ProductCard";
import QuickView from "../components/QuickView";

import useCart from "../hooks/useCart";
import useWishlist from "../hooks/useWishlist";

const initialFilters = {
  search: "",
  category: "all",
  minPrice: 0,
  maxPrice: 5000,
  sizes: [],
  colors: [],
  tags: []
};

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [sort, setSort] = useState("default");

  const { addToCart } = useCart();

  const {
    toggleWishlist,
    isWishlisted
  } = useWishlist();

  const type = searchParams.get("type") || "";
  const collection = searchParams.get("collection") || "";

  const filters = {
    search: searchParams.get("search") || "",
    category: searchParams.get("category") || "all",
    minPrice: Number(searchParams.get("minPrice") || 0),
    maxPrice: Number(searchParams.get("maxPrice") || 5000),
    sizes: searchParams.getAll("size"),
    colors: searchParams.getAll("color"),
    tags: searchParams.getAll("tag")
  };

  function setFilters(update) {
    const next =
      typeof update === "function"
        ? update(filters)
        : update;

    const params = new URLSearchParams(searchParams);

    [
      "search",
      "category",
      "minPrice",
      "maxPrice",
      "size",
      "color",
      "tag"
    ].forEach((key) => params.delete(key));

    if (next.search) {
      params.set("search", next.search);
    }

    if (next.category !== "all") {
      params.set("category", next.category);
    }

    const maxPrice = Math.max(0, Math.min(5000, next.maxPrice));
    const minPrice = Math.max(0, Math.min(maxPrice, next.minPrice));

    if (minPrice > 0) {
      params.set("minPrice", minPrice);
    }

    if (maxPrice !== 5000) {
      params.set("maxPrice", maxPrice);
    }

    next.sizes.forEach((size) => params.append("size", size));
    next.colors.forEach((color) => params.append("color", color));
    next.tags.forEach((tag) => params.append("tag", tag));

    setSearchParams(params, { replace: true });
  }

  function resetFilters() {
    setSearchParams({});
    setSort("default");
  }

  function removeFilter(name, value) {
    setFilters((prev) => ({
      ...prev,

      [name]: Array.isArray(prev[name])
        ? prev[name].filter((item) => item !== value)
        : initialFilters[name]
    }));
  }

  function removeParam(name) {
    const params = new URLSearchParams(searchParams);

    params.delete(name);
    setSearchParams(params);
  }

  // Product filtering

  const filteredProducts = products.filter((product) => {
    const price = product.discountPrice ?? product.price;

    const searchText = filters.search.toLowerCase().trim();

    const matchesSearch = [
      product.name,
      product.description,
      product.collection,
      product.category,
      ...(product.tags || [])
    ]
      .join(" ")
      .toLowerCase()
      .includes(searchText);

    const matchesCategory =
      filters.category === "all" ||
      product.category === filters.category;

    const matchesPrice =
      price >= filters.minPrice &&
      price <= filters.maxPrice;

    const matchesSize =
      filters.sizes.length === 0 ||
      filters.sizes.some((size) => product.sizes.includes(size));

    const matchesColor =
      filters.colors.length === 0 ||
      product.colors.some((color) =>
        filters.colors.includes(color.name)
      );

    const matchesTags =
      filters.tags.length === 0 ||
      filters.tags.some((tag) => product.tags.includes(tag));

    const matchesCollection =
      !collection || product.collection === collection;

    const matchesType =
      !type ||
      (type === "new" && product.isNewArrival) ||
      (
        type === "sale" &&
        product.discountPrice != null &&
        product.discountPrice < product.price
      );

    return (
      product.status &&
      matchesSearch &&
      matchesCategory &&
      matchesPrice &&
      matchesSize &&
      matchesColor &&
      matchesTags &&
      matchesCollection &&
      matchesType
    );
  });

  // Product sorting

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const priceA = a.discountPrice ?? a.price;
    const priceB = b.discountPrice ?? b.price;

    if (sort === "low") return priceA - priceB;
    if (sort === "high") return priceB - priceA;

    if (sort === "name") {
      return a.name.localeCompare(b.name);
    }

    return 0;
  });

  function handleWishlist(product) {
    const saved = isWishlisted(product._id);

    toggleWishlist(product);

    toast.success(
      saved
        ? "Removed from wishlist"
        : "Added to wishlist"
    );
  }

  function handleAddToCart(item) {
    const added = addToCart(item);

    if (!added) {
      toast.error("Not enough stock available");
      return false;
    }

    toast.success("Added to your shopping bag");
    return true;
  }

  const categoryName = categories.find(
    (item) => item.slug === filters.category
  )?.name;

  const pageTitle =
    type === "new"
      ? "New Arrivals"
      : type === "sale"
        ? "The Sale Edit"
        : collection || categoryName || "Men's Collection";

  // Selected filter chips

  const activeFilters = [
    ...(filters.search
      ? [{
          name: "search",
          value: filters.search,
          label: `Search: ${filters.search}`
        }]
      : []),

    ...(filters.category !== "all"
      ? [{
          name: "category",
          value: filters.category,
          label: categoryName || filters.category
        }]
      : []),

    ...filters.sizes.map((size) => ({
      name: "sizes",
      value: size,
      label: `Size: ${size}`
    })),

    ...filters.colors.map((color) => ({
      name: "colors",
      value: color,
      label: color
    })),

    ...filters.tags.map((tag) => ({
      name: "tags",
      value: tag,
      label: tag
    })),

    ...(filters.minPrice > 0
      ? [{
          name: "minPrice",
          value: filters.minPrice,
          label: `Min ₹${filters.minPrice}`
        }]
      : []),

    ...(filters.maxPrice < 5000
      ? [{
          name: "maxPrice",
          value: filters.maxPrice,
          label: `Max ₹${filters.maxPrice}`
        }]
      : [])
  ];

  return (
    <section className="min-h-screen w-full bg-[#171717] text-[#F1EADC]">

      <div className="max-w-[1600px] mx-auto flex items-start">

        {/* Desktop Filter Sidebar */}

        <div className="hidden lg:block w-[250px] xl:w-[280px] shrink-0 border-r border-white/10 sticky top-0 max-h-screen overflow-y-auto">

          <FilterSidebar
            filters={filters}
            setFilters={setFilters}
            onReset={resetFilters}
          />

        </div>

        {/* Main Product Section */}

        <div className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-8">

          {/* Heading */}

          <p className="text-[10px] tracking-[3px] text-[#999999] mb-3">
            URBANX / THE COLLECTION
          </p>

          <h1 className="text-3xl md:text-4xl lg:text-5xl tracking-tight">
            {pageTitle}
          </h1>

          <p className="text-sm text-white/50 mt-3">
            Discover your next essential.
          </p>

          {/* Filter and Sorting Bar */}

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 mt-7 pb-4">

            <div className="flex items-center gap-3">

              <button
                onClick={() => setFilterOpen(true)}
                className="lg:hidden flex items-center gap-2 border border-white/20 px-4 py-3 text-xs"
              >
                <FiSliders size={16} />
                Filters
              </button>

              <p className="text-xs text-[#AAAAAA]">
                {sortedProducts.length} Products
              </p>

            </div>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort products"
              className="bg-[#202020] border border-white/15 px-3 py-3 text-xs outline-none"
            >
              <option value="default">Default Sorting</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>

          </div>

          {/* Selected Filters */}

          {(activeFilters.length > 0 || type || collection) && (

            <div className="flex items-center flex-wrap gap-2 py-4">

              {activeFilters.map((filter) => (
                <button
                  key={`${filter.name}-${filter.value}`}
                  onClick={() =>
                    removeFilter(filter.name, filter.value)
                  }
                  className="flex items-center gap-2 bg-[#292929] px-3 py-2 text-xs hover:bg-[#404040] transition"
                >
                  {filter.label}
                  <FiX size={13} />
                </button>
              ))}

              {type && (
                <button
                  onClick={() => removeParam("type")}
                  className="flex items-center gap-2 bg-[#292929] px-3 py-2 text-xs"
                >
                  {type === "sale" ? "Sale" : "New Arrivals"}
                  <FiX size={13} />
                </button>
              )}

              {collection && (
                <button
                  onClick={() => removeParam("collection")}
                  className="flex items-center gap-2 bg-[#292929] px-3 py-2 text-xs"
                >
                  {collection}
                  <FiX size={13} />
                </button>
              )}

              <button
                onClick={resetFilters}
                className="text-xs underline text-white/60 hover:text-white"
              >
                Clear All
              </button>

            </div>

          )}

          {/* Products Grid */}

          {sortedProducts.length > 0 ? (

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 mt-5">

              {sortedProducts.map((product) => (

                <ProductCard
                  key={product._id}
                  product={product}
                  onQuickView={setSelectedProduct}
                  onWishlist={handleWishlist}
                  isWishlisted={isWishlisted(product._id)}
                />

              ))}

            </div>

          ) : (

            <div className="min-h-[400px] flex flex-col items-center justify-center text-center">

              <FiShoppingBag size={45} className="text-white/30" />

              <h2 className="text-2xl mt-5">
                No Products Found
              </h2>

              <p className="text-sm text-white/50 mt-3">
                Try changing your search or filters.
              </p>

              <button
                onClick={resetFilters}
                className="mt-6 bg-[#F1EADC] text-black px-6 py-3 text-sm"
              >
                Clear All Filters
              </button>

            </div>

          )}

        </div>

      </div>

      {/* Mobile Filters */}

      <MobileFilter
        isOpen={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        setFilters={setFilters}
        onReset={resetFilters}
        totalProducts={sortedProducts.length}
      />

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