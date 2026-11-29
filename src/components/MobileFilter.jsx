import { useEffect } from "react";
import { FiX } from "react-icons/fi";
import FilterSidebar from "./FilterSidebar";

export default function MobileFilter({
  isOpen,
  onClose,
  filters,
  setFilters,
  onReset,
  totalProducts
}) {

  useEffect(() => {

    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleEscape(e) {

      if (e.key === "Escape") {
        onClose();
      }

    }

    document.addEventListener("keydown", handleEscape);

    return () => {

      document.body.style.overflow = previousOverflow;

      document.removeEventListener("keydown", handleEscape);

    };

  }, [isOpen, onClose]);

  return (

    <div
      className={`fixed inset-0 z-[100] lg:hidden ${
        isOpen
          ? "visible pointer-events-auto"
          : "invisible pointer-events-none"
      }`}
      aria-hidden={!isOpen}
    >

      {/* Background Overlay */}

      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Filter Drawer */}

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Product filters"
        className={`absolute top-0 left-0 h-dvh w-[88%] max-w-[380px] bg-[#171717] text-[#F1EADC] flex flex-col shadow-2xl transition-transform duration-500 ease-in-out ${
          isOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >

        {/* Header */}

        <div className="shrink-0 flex items-center justify-between px-5 py-5 border-b border-white/10">

          <div>

            <p className="text-[10px] tracking-[3px] text-[#999999] mb-1">
              URBANX COLLECTION
            </p>

            <h2 className="text-xl font-medium">
              Refine Your Style
            </h2>

          </div>

          <button
            onClick={onClose}
            aria-label="Close filters"
            className="w-10 h-10 flex items-center justify-center border border-white/15 hover:bg-white/10 transition"
          >

            <FiX size={22} />

          </button>

        </div>

        {/* Scrollable Filters */}

        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain">

          <FilterSidebar
            filters={filters}
            setFilters={setFilters}
            onReset={onReset}
          />

        </div>

        {/* Bottom Buttons */}

        <div className="shrink-0 border-t border-white/10 bg-[#171717] p-4 pb-[max(16px,env(safe-area-inset-bottom))]">

          <div className="flex items-center gap-3">

            <button
              onClick={onReset}
              className="w-[30%] border border-white/20 py-4 text-xs tracking-wider hover:bg-white/10 transition"
            >

              RESET

            </button>

            <button
              onClick={onClose}
              className="flex-1 bg-[#F1EADC] text-[#171717] py-4 px-2 text-xs font-medium tracking-wider hover:bg-white transition"
            >

              SHOW {totalProducts} PRODUCTS

            </button>

          </div>

        </div>

      </div>

    </div>

  );
}