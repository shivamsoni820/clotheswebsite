import { useState } from "react";
import { Link } from "react-router-dom";

import {
  FiPlus,
  FiMinus,
  FiSearch,
  FiX,
  FiHeadphones,
  FiArrowUpRight,
  FiHelpCircle
} from "react-icons/fi";

import faqData from "../data/faqData";

export default function FAQ() {

  const [activeId, setActiveId] = useState("1");
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const categories = [
    "All",
    ...new Set(
      faqData
        .filter((item) => item.status)
        .map((item) => item.category)
    )
  ];

  const filteredFAQs = faqData.filter((item) => {

    const matchesCategory =
      activeCategory === "All" ||
      item.category === activeCategory;

    const matchesSearch = (
      item.question + " " + item.answer
    ).toLowerCase().includes(
      search.toLowerCase().trim()
    );

    return item.status &&
      matchesCategory &&
      matchesSearch;

  });

  function toggleFAQ(id) {

    setActiveId((prev) =>
      prev === id ? null : id
    );

  }

  function resetFilters() {

    setSearch("");
    setActiveCategory("All");
    setActiveId(null);

  }

  return (

    <section
      id="faq"
      className="w-full bg-[#1C1B17] text-[#F1EADC] py-12 md:py-16 lg:py-20"
    >

      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">

        {/* Section Heading */}

        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">

          <p className="text-[10px] md:text-xs tracking-[4px] text-[#A9AD91] mb-4">

            URBANX / CLIENT SERVICES

          </p>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight">

            How can we help?

          </h2>

          <p className="text-sm md:text-base text-[#A9A69C] leading-relaxed mt-4">

            Everything you need to know about your
            URBANX experience.

          </p>

        </div>

        {/* Search */}

        <div className="relative max-w-xl mx-auto">

          <FiSearch
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
          />

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your questions..."
            aria-label="Search frequently asked questions"
            className="w-full bg-[#25251F] border border-white/15 py-4 pl-12 pr-12 text-sm outline-none focus:border-[#A9AD91] transition-colors"
          />

          {search && (

            <button
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
            >

              <FiX size={18} />

            </button>

          )}

        </div>

        {/* Category Filters */}

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-6 mb-10">

          {categories.map((category) => (

            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setActiveId(null);
              }}
              aria-pressed={activeCategory === category}
              className={`px-4 sm:px-6 py-3 text-xs border transition-all duration-300 ${
                activeCategory === category
                  ? "bg-[#F1EADC] text-[#171717] border-[#F1EADC]"
                  : "bg-transparent text-white/60 border-white/15 hover:border-white hover:text-white"
              }`}
            >

              {category}

            </button>

          ))}

        </div>

        {/* Main FAQ Section */}

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 lg:gap-14 items-start">

          {/* Questions */}

          <div className="min-w-0">

            <div className="flex items-center justify-between gap-3 mb-5">

              <h3 className="text-xl md:text-2xl">

                Frequently Asked Questions

              </h3>

              <p className="text-xs text-white/40 shrink-0">

                {filteredFAQs.length} Questions

              </p>

            </div>

            {filteredFAQs.length > 0 ? (

              <div className="border-t border-white/15">

                {filteredFAQs.map((item, index) => (

                  <div
                    key={item._id}
                    className="border-b border-white/15"
                  >

                    {/* Question */}

                    <button
                      onClick={() => toggleFAQ(item._id)}
                      aria-expanded={activeId === item._id}
                      aria-controls={`faq-answer-${item._id}`}
                      className="group w-full flex items-center gap-3 sm:gap-5 text-left py-5 md:py-6"
                    >

                      <span className="text-xs text-[#858773] shrink-0">

                        {String(index + 1).padStart(2, "0")}

                      </span>

                      <h4 className={`flex-1 text-sm sm:text-base md:text-lg transition-colors ${
                        activeId === item._id
                          ? "text-[#F1EADC]"
                          : "text-[#C9C4B9] group-hover:text-white"
                      }`}>

                        {item.question}

                      </h4>

                      <span className={`w-9 h-9 shrink-0 rounded-full border flex items-center justify-center transition-all duration-300 ${
                        activeId === item._id
                          ? "bg-[#F1EADC] text-black border-[#F1EADC]"
                          : "border-white/20 text-white"
                      }`}>

                        {activeId === item._id
                          ? <FiMinus size={17} />
                          : <FiPlus size={17} />}

                      </span>

                    </button>

                    {/* Animated Answer */}

                    <div
                      id={`faq-answer-${item._id}`}
                      aria-hidden={activeId !== item._id}
                      className={`grid transition-all duration-500 ease-in-out ${
                        activeId === item._id
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >

                      <div className="overflow-hidden">

                        <p className="pl-7 sm:pl-9 pr-5 pb-6 text-sm md:text-base leading-relaxed text-[#A9A69C]">

                          {item.answer}

                        </p>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

            ) : (

              /* Empty State */

              <div className="min-h-[300px] flex flex-col items-center justify-center text-center border border-white/10">

                <FiHelpCircle
                  size={45}
                  className="text-white/30"
                />

                <h3 className="text-xl mt-4">

                  No questions found

                </h3>

                <p className="text-sm text-white/50 mt-2">

                  Try a different search or category.

                </p>

                <button
                  onClick={resetFilters}
                  className="mt-5 bg-[#F1EADC] text-black px-6 py-3 text-xs"
                >

                  CLEAR FILTERS

                </button>

              </div>

            )}

          </div>

          {/* Customer Support Card */}

          <div className="relative overflow-hidden bg-[#303027] border border-white/10 p-6 md:p-8 lg:sticky lg:top-6">

            <div className="absolute -top-20 -right-20 w-52 h-52 rounded-full bg-[#62654A]/20 blur-3xl pointer-events-none" />

            <div className="relative">

              <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center mb-7">

                <FiHeadphones size={25} />

              </div>

              <p className="text-[10px] tracking-[3px] text-[#A9AD91] mb-3">

                PERSONAL ASSISTANCE

              </p>

              <h3 className="text-2xl md:text-3xl leading-tight">

                Still have a question?

              </h3>

              <p className="text-sm text-[#B5B1A7] leading-relaxed mt-4">

                Need help with your order, sizing,
                payment or shopping experience?
                Explore our customer services.

              </p>

              <div className="border-t border-white/15 mt-6 pt-6">

                <Link
                  to="/contact"
                  className="group flex items-center justify-between gap-3 bg-[#F1EADC] text-[#171717] px-5 py-4 text-xs tracking-wider hover:bg-white transition-all"
                >

                  CONTACT US

                  <FiArrowUpRight
                    size={18}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />

                </Link>

              </div>

              <p className="text-xs text-white/40 mt-5">

                URBANX — Made for the modern generation.

              </p>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}