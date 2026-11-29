import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

import {
  FiArrowUpRight,
  FiArrowUp,
  FiTruck,
  FiRefreshCcw,
  FiShield,
  FiGlobe
} from "react-icons/fi";

import categories from "../data/categories";

const benefits = [
  {
    id: 1,
    icon: FiTruck,
    title: "Free Shipping",
    description: "On orders above ₹1,999"
  },
  {
    id: 2,
    icon: FiRefreshCcw,
    title: "Easy Returns",
    description: "Proposed 7-day return policy"
  },
  {
    id: 3,
    icon: FiShield,
    title: "Payment Options",
    description: "UPI, Cards and COD — Demo"
  }
];

const shopLinks = [
  { name: "All Products", link: "/products" },
  { name: "New Arrivals", link: "/products?type=new" },
  { name: "Sale", link: "/products?type=sale" }
];

const customerLinks = [
  { name: "My Account", link: "/login" },
  { name: "Shopping Bag", link: "/cart" },
  { name: "Wishlist", link: "/wishlist" },
  { name: "FAQ & Help", link: "/faq" }
];

const brandLinks = [
  { name: "About URBANX", link: "/about" },
  { name: "Our Collection", link: "/products" },
  { name: "Exclusive Offers", link: "/products?type=sale" }
];

export default function Footer() {

  const [email, setEmail] = useState("");

  function handleSubscribe(e) {

    e.preventDefault();

    const userEmail = email.trim().toLowerCase();

    if (!userEmail) {
      toast.error("Please enter your email");
      return;
    }

    try {

      const savedEmails = JSON.parse(
        localStorage.getItem("urbanx_newsletter") || "[]"
      );

      const subscribers = Array.isArray(savedEmails)
        ? savedEmails
        : [];

      if (subscribers.includes(userEmail)) {
        toast.info("Email already registered");
        return;
      }

      localStorage.setItem(
        "urbanx_newsletter",
        JSON.stringify([...subscribers, userEmail])
      );

      toast.success("Demo subscription successful");

      setEmail("");

    } catch {

      toast.error("Unable to subscribe");

    }

  }

  function scrollToTop() {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  }

  const linkClass =
    "text-sm text-[#A9A69C] hover:text-[#F1EADC] transition-colors duration-300";

  return (

    <footer className="w-full bg-[#141410] text-[#F1EADC] border-t border-white/10">

      {/* Brand Benefits */}

      <div className="border-b border-white/10">

        <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-20 grid grid-cols-1 sm:grid-cols-3 py-8 gap-7">

          {benefits.map((item) => {

            const Icon = item.icon;

            return (

              <div
                key={item.id}
                className="flex items-center justify-center gap-4"
              >

                <Icon
                  size={30}
                  className="text-[#A9AD91] shrink-0"
                />

                <div>

                  <h3 className="text-sm md:text-base">
                    {item.title}
                  </h3>

                  <p className="text-xs text-white/40 mt-1">
                    {item.description}
                  </p>

                </div>

              </div>

            );

          })}

        </div>

      </div>

      {/* Main Footer */}

      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-20 pt-12 md:pt-16">

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-[1.5fr_1fr_1fr_1fr_1fr] gap-8 lg:gap-10">

          {/* Brand Information */}

          <div className="col-span-2 md:col-span-1">

            <Link
              to="/"
              className="text-3xl tracking-[5px]"
            >

              URBANX

              <sup className="text-[10px] tracking-normal">
                ®
              </sup>

            </Link>

            <p className="text-sm text-[#A9A69C] leading-relaxed mt-5 max-w-[280px]">

              Contemporary fashion for the modern generation.
              Designed for confidence, individuality and
              effortless expression.

            </p>

            <p className="text-xs tracking-[3px] text-[#A9AD91] mt-6">

              WEAR YOUR IDENTITY.

            </p>

          </div>

          {/* Shop Links */}

          <div>

            <h3 className="text-xs tracking-[2px] text-[#A9AD91] mb-6">
              SHOP
            </h3>

            <div className="flex flex-col gap-4">

              {shopLinks.map((item) => (

                <Link
                  key={item.name}
                  to={item.link}
                  className={linkClass}
                >
                  {item.name}
                </Link>

              ))}

            </div>

          </div>

          {/* Categories */}

          <div>

            <h3 className="text-xs tracking-[2px] text-[#A9AD91] mb-6">
              CATEGORIES
            </h3>

            <div className="flex flex-col gap-4">

              {categories.map((category) => (

                <Link
                  key={category._id || category.id}
                  to={`/products?category=${category.slug}`}
                  className={linkClass}
                >
                  {category.name}
                </Link>

              ))}

            </div>

          </div>

          {/* Customer Services */}

          <div>

            <h3 className="text-xs tracking-[2px] text-[#A9AD91] mb-6">
              CUSTOMER SERVICES
            </h3>

            <div className="flex flex-col gap-4">

              {customerLinks.map((item) => (

                <Link
                  key={item.name}
                  to={item.link}
                  className={linkClass}
                >
                  {item.name}
                </Link>

              ))}

            </div>

          </div>

          {/* Brand Links */}

          <div>

            <h3 className="text-xs tracking-[2px] text-[#A9AD91] mb-6">
              THE BRAND
            </h3>

            <div className="flex flex-col gap-4">

              {brandLinks.map((item) => (

                <Link
                  key={item.name}
                  to={item.link}
                  className={linkClass}
                >
                  {item.name}
                </Link>

              ))}

            </div>

          </div>

        </div>

        {/* Newsletter Section */}

        <div className="mt-12 md:mt-16 border-y border-white/10 py-10 md:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">

          <div>

            <p className="text-[10px] tracking-[4px] text-[#A9AD91] mb-3">
              THE URBANX INNER CIRCLE
            </p>

            <h2 className="text-3xl md:text-4xl tracking-tight">
              Stay in the loop.
            </h2>

            <p className="text-sm text-[#A9A69C] mt-3">
              New collections. Exclusive offers. Modern essentials.
            </p>

          </div>

          <div className="w-full lg:max-w-lg">

            <form
              onSubmit={handleSubscribe}
              className="w-full flex border border-white/20"
            >

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Newsletter email"
                required
                className="flex-1 min-w-0 bg-transparent px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-inset focus:ring-[#A9AD91]"
              />

              <button
                type="submit"
                className="flex items-center justify-center gap-2 bg-[#F1EADC] text-[#171717] px-4 sm:px-6 py-4 text-xs font-medium hover:bg-white transition"
              >

                SUBSCRIBE

                <FiArrowUpRight
                  size={17}
                  className="hidden sm:block"
                />

              </button>

            </form>

            <p className="text-[10px] text-white/40 mt-3">
              Demo newsletter — use a test email.
            </p>

          </div>

        </div>

        {/* Payment Methods */}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 py-7">

          <p className="text-[10px] tracking-[3px] text-[#A9AD91]">
            AVAILABLE DEMO PAYMENT METHODS
          </p>

          <div className="flex flex-wrap gap-2">

            {[
              "UPI",
              "VISA",
              "Mastercard",
              "RuPay",
              "Net Banking",
              "COD"
            ].map((method) => (

              <span
                key={method}
                className="px-4 py-2 border border-white/15 text-xs text-[#C9C4B9]"
              >
                {method}
              </span>

            ))}

          </div>

        </div>

        {/* Large URBANX Text */}

        <div className="w-full overflow-hidden select-none">

          <svg
            viewBox="0 0 1000 210"
            className="w-full h-auto"
            aria-hidden="true"
          >

            <text
              x="500"
              y="180"
              textAnchor="middle"
              fontSize="230"
              fontWeight="bold"
              fontFamily="Arial, sans-serif"
              textLength="990"
              lengthAdjust="spacingAndGlyphs"
              fill="#303027"
            >

              URBANX

            </text>

          </svg>

        </div>

        {/* Bottom Footer */}

        <div className="border-t border-white/10 py-6 flex flex-col md:flex-row items-center justify-between gap-5">

          <p className="text-xs text-white/40 text-center">

            © {new Date().getFullYear()} URBANX.
            All rights reserved.

          </p>

          {/* Developer Credit */}

          <p className="text-xs tracking-wider text-[#A9A69C]">

            Crafted by{" "}

            <span className="text-[#F1EADC] font-medium">
              Shivam Soni
            </span>

          </p>

          <div className="flex items-center gap-6">

            <div className="flex items-center gap-2 text-xs text-white/50">

              <FiGlobe size={16} />

              INDIA / INR ₹

            </div>

            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group flex items-center gap-3 text-xs"
            >

              <span className="hidden lg:block">
                BACK TO TOP
              </span>

              <span className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-[#F1EADC] group-hover:text-black transition">

                <FiArrowUp size={18} />

              </span>

            </button>

          </div>

        </div>

      </div>

    </footer>

  );

}