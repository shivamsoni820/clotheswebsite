import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import {
  FiSearch,
  FiUser,
  FiHeart,
  FiShoppingBag,
  FiChevronDown,
  FiMenu,
  FiX
} from "react-icons/fi";

import categories from "../data/categories";
import useCart from "../hooks/useCart";
import useWishlist from "../hooks/useWishlist";

export default function Navbar() {

  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  const collections = [
    { name: "Global Energy", value: "Global Energy" },
    { name: "Sharp Layers", value: "Sharp Layers" },
    { name: "Laid-back Luxe", value: "Laid-back Luxe" },
    { name: "Streetwear", value: "Streetwear", tag: true }
  ];

  function closeMenu() {
    setMenuOpen(false);
    setSearchOpen(false);
  }

  function handleSearch(e) {

    e.preventDefault();

    const value = search.trim();

    if (!value) return;

    navigate(`/products?search=${encodeURIComponent(value)}`);

    closeMenu();
    setSearch("");

  }

  return (

    <header className="relative z-50 w-full bg-[#1C1B17] text-[#F1EADC]">

      {/* Announcement Bar */}

      <div className="bg-[#303027] px-4 lg:px-12 py-2 flex items-center justify-between text-[10px] md:text-xs tracking-wider">

        <p className="hidden md:block">
          NEW DROP — SPRING '25
        </p>

        <p className="mx-auto md:mx-0">
          FREE SHIPPING ABOVE ₹1,999
        </p>

        <p className="hidden md:block">
          INDIA / INR ₹
        </p>

      </div>

      {/* Main Navbar */}

      <nav className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-8 xl:px-20 h-[70px] lg:h-[85px] flex items-center justify-between gap-3">

        {/* Mobile Menu Button */}

        <button
          onClick={() => {
            setMenuOpen(!menuOpen);
            setSearchOpen(false);
          }}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="lg:hidden"
        >

          {menuOpen
            ? <FiX size={23} />
            : <FiMenu size={23} />}

        </button>

        {/* Logo */}

        <Link
          to="/"
          onClick={closeMenu}
          className="text-xl sm:text-2xl lg:text-3xl tracking-[4px] whitespace-nowrap"
        >

          URBANX

          <sup className="text-[10px] tracking-normal">
            ®
          </sup>

        </Link>

        {/* Desktop Navigation */}

        <div className="hidden lg:flex items-center gap-5 xl:gap-8 text-sm whitespace-nowrap">

          {/* Men Dropdown */}

          <div className="relative group py-6">

            <Link
              to="/products"
              onClick={closeMenu}
              className="flex items-center gap-2 hover:text-[#A9AD91] transition"
            >

              Men

              <FiChevronDown
                size={14}
                className="group-hover:rotate-180 transition-transform duration-300"
              />

            </Link>

            <div className="absolute top-full left-0 w-56 hidden group-hover:block group-focus-within:block bg-[#25251F] border border-white/10 p-2 shadow-2xl">

              <Link
                to="/products"
                onClick={closeMenu}
                className="block px-4 py-3 hover:bg-white/10"
              >
                All Products
              </Link>

              {categories.map((category) => (

                <Link
                  key={category._id || category.id}
                  to={`/products?category=${category.slug}`}
                  onClick={closeMenu}
                  className="block px-4 py-3 hover:bg-white/10 transition"
                >

                  {category.name}

                </Link>

              ))}

            </div>

          </div>

          {/* Collections Dropdown */}

          <div className="relative group py-6">

            <Link
              to="/products"
              onClick={closeMenu}
              className="flex items-center gap-2 hover:text-[#A9AD91] transition"
            >

              Collections

              <FiChevronDown
                size={14}
                className="group-hover:rotate-180 transition-transform duration-300"
              />

            </Link>

            <div className="absolute top-full left-0 w-56 hidden group-hover:block group-focus-within:block bg-[#25251F] border border-white/10 p-2 shadow-2xl">

              {collections.map((item) => (

                <Link
                  key={item.value}
                  to={`/products?${item.tag ? "tag" : "collection"}=${encodeURIComponent(item.value)}`}
                  onClick={closeMenu}
                  className="block px-4 py-3 hover:bg-white/10 transition"
                >

                  {item.name}

                </Link>

              ))}

            </div>

          </div>

          {/* New Arrivals */}

          <Link
            to="/products?type=new"
            onClick={closeMenu}
            className="hover:text-[#A9AD91] transition"
          >

            New Arrivals

          </Link>

          {/* Sale — No Hover or Active Color */}

          <Link
            to="/products?type=sale"
            onClick={closeMenu}
            className="text-[#F1EADC] focus:outline-none focus-visible:outline focus-visible:outline-[#A9AD91]"
          >

            Sale

          </Link>

          {/* About Us */}

          <NavLink
            to="/about"
            onClick={closeMenu}
            className={({ isActive }) =>
              `transition ${
                isActive
                  ? "text-[#A9AD91]"
                  : "hover:text-[#A9AD91]"
              }`
            }
          >

            About Us

          </NavLink>

        </div>

        {/* Navbar Icons */}

        <div className="flex items-center gap-3 sm:gap-5 lg:gap-5 xl:gap-6">

          {/* Search */}

          <button
            onClick={() => {
              setSearchOpen(!searchOpen);
              setMenuOpen(false);
            }}
            aria-label="Search products"
            aria-expanded={searchOpen}
            className="hover:text-[#A9AD91] transition"
          >

            {searchOpen
              ? <FiX size={21} />
              : <FiSearch size={21} />}

          </button>

          {/* Profile */}

          <Link
            to="/login"
            onClick={closeMenu}
            aria-label="Profile"
            className="hidden sm:block hover:text-[#A9AD91] transition"
          >

            <FiUser size={21} />

          </Link>

          {/* Wishlist */}

          <Link
            to="/wishlist"
            onClick={closeMenu}
            aria-label={`Wishlist, ${wishlistCount} products`}
            className="relative hidden sm:block hover:text-[#A9AD91] transition"
          >

            <FiHeart size={22} />

            {wishlistCount > 0 && (

              <span className="absolute -top-2 -right-2 bg-[#62654A] text-white rounded-full min-w-4 h-4 px-1 flex items-center justify-center text-[10px]">

                {wishlistCount}

              </span>

            )}

          </Link>

          {/* Shopping Bag */}

          <Link
            to="/cart"
            onClick={closeMenu}
            aria-label={`Shopping bag, ${cartCount} items`}
            className="relative hover:text-[#A9AD91] transition"
          >

            <FiShoppingBag size={22} />

            <span className="absolute -top-2 -right-2 bg-[#62654A] text-white rounded-full min-w-4 h-4 px-1 flex items-center justify-center text-[10px]">

              {cartCount}

            </span>

          </Link>

        </div>

      </nav>

      {/* Search Panel */}

      {searchOpen && (

        <div className="absolute top-full left-0 w-full bg-[#25251F] border-t border-white/10 p-5 shadow-xl">

          <form
            onSubmit={handleSearch}
            className="max-w-3xl mx-auto flex items-center border border-white/20"
          >

            <FiSearch
              className="ml-4 shrink-0"
              size={20}
            />

            <input
              autoFocus
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") closeMenu();
              }}
              placeholder="Search your style..."
              aria-label="Search products"
              className="flex-1 min-w-0 bg-transparent px-4 py-4 text-sm outline-none"
            />

            <button
              type="submit"
              className="bg-[#F1EADC] text-black px-5 py-4 text-xs hover:bg-white transition"
            >

              SEARCH

            </button>

          </form>

        </div>

      )}

      {/* Mobile Navigation */}

      {menuOpen && (

        <div className="lg:hidden absolute top-full left-0 w-full max-h-[75dvh] overflow-y-auto bg-[#25251F] border-t border-white/10 p-5 shadow-xl">

          <Link
            to="/"
            onClick={closeMenu}
            className="block py-3 border-b border-white/10"
          >

            Home

          </Link>

          <Link
            to="/products"
            onClick={closeMenu}
            className="block py-3 border-b border-white/10"
          >

            All Products

          </Link>

          {/* Mobile Categories */}

          <p className="text-xs tracking-[2px] text-[#A9AD91] mt-5 mb-2">

            CATEGORIES

          </p>

          {categories.map((category) => (

            <Link
              key={category._id || category.id}
              to={`/products?category=${category.slug}`}
              onClick={closeMenu}
              className="block py-3 border-b border-white/10"
            >

              {category.name}

            </Link>

          ))}

          {/* Mobile Collections */}

          <p className="text-xs tracking-[2px] text-[#A9AD91] mt-5 mb-2">

            COLLECTIONS

          </p>

          {collections.map((item) => (

            <Link
              key={item.value}
              to={`/products?${item.tag ? "tag" : "collection"}=${encodeURIComponent(item.value)}`}
              onClick={closeMenu}
              className="block py-3 border-b border-white/10"
            >

              {item.name}

            </Link>

          ))}

          {/* Other Mobile Links */}

          <Link
            to="/products?type=new"
            onClick={closeMenu}
            className="block py-3 border-b border-white/10"
          >

            New Arrivals

          </Link>

          {/* Mobile Sale */}

          <Link
            to="/products?type=sale"
            onClick={closeMenu}
            className="block py-3 border-b border-white/10 text-[#F1EADC]"
          >

            Sale

          </Link>

          <Link
            to="/about"
            onClick={closeMenu}
            className="block py-3 border-b border-white/10"
          >

            About Us

          </Link>

          <Link
            to="/faq"
            onClick={closeMenu}
            className="block py-3 border-b border-white/10"
          >

            FAQ & Help

          </Link>

          <Link
            to="/wishlist"
            onClick={closeMenu}
            className="flex items-center gap-3 py-3 border-b border-white/10"
          >

            <FiHeart size={18} />

            Wishlist ({wishlistCount})

          </Link>

          <Link
            to="/cart"
            onClick={closeMenu}
            className="flex items-center gap-3 py-3 border-b border-white/10"
          >

            <FiShoppingBag size={18} />

            Shopping Bag ({cartCount})

          </Link>

          <Link
            to="/login"
            onClick={closeMenu}
            className="flex items-center gap-3 py-3"
          >

            <FiUser size={18} />

            My Account

          </Link>

        </div>

      )}

    </header>

  );

}