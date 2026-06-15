"use client";

import { useState } from "react";
import { X, SlidersHorizontal } from "lucide-react";
import { CATEGORIES, FABRICS, COLORS } from "@/types";

export type Filters = {
  category: string;
  fabric: string;
  color: string;
  minPrice: number;
  maxPrice: number;
  sort: string;
};

export const DEFAULT_FILTERS: Filters = {
  category: "",
  fabric: "",
  color: "",
  minPrice: 0,
  maxPrice: 15000,
  sort: "newest",
};

const PRICE_RANGES = [
  { label: "Under ₹1,000", min: 0, max: 1000 },
  { label: "₹1,000 - ₹2,500", min: 1000, max: 2500 },
  { label: "₹2,500 - ₹5,000", min: 2500, max: 5000 },
  { label: "₹5,000 - ₹10,000", min: 5000, max: 10000 },
  { label: "Above ₹10,000", min: 10000, max: 100000 },
];

const SORT_OPTIONS = [
  { label: "Newest First", value: "newest" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Popularity", value: "popularity" },
  { label: "Best Discount", value: "discount" },
];

export default function FilterSidebar({
  filters,
  onChange,
}: {
  filters: Filters;
  onChange: (filters: Filters) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  function update(partial: Partial<Filters>) {
    onChange({ ...filters, ...partial });
  }

  function reset() {
    onChange(DEFAULT_FILTERS);
  }

  const content = (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="font-semibold text-maroon mb-2 text-sm uppercase tracking-wide">
          Sort By
        </h3>
        <div className="flex flex-col gap-1.5">
          {SORT_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2 text-sm cursor-pointer"
            >
              <input
                type="radio"
                name="sort"
                checked={filters.sort === opt.value}
                onChange={() => update({ sort: opt.value })}
                className="accent-maroon"
              />
              {opt.label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-maroon mb-2 text-sm uppercase tracking-wide">
          Category
        </h3>
        <div className="flex flex-col gap-1.5">
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="radio"
              name="category"
              checked={filters.category === ""}
              onChange={() => update({ category: "" })}
              className="accent-maroon"
            />
            All Categories
          </label>
          {CATEGORIES.map((cat) => (
            <label key={cat} className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="radio"
                name="category"
                checked={filters.category === cat}
                onChange={() => update({ category: cat })}
                className="accent-maroon"
              />
              {cat}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-maroon mb-2 text-sm uppercase tracking-wide">
          Fabric
        </h3>
        <div className="flex flex-col gap-1.5">
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="radio"
              name="fabric"
              checked={filters.fabric === ""}
              onChange={() => update({ fabric: "" })}
              className="accent-maroon"
            />
            All Fabrics
          </label>
          {FABRICS.map((f) => (
            <label key={f} className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="radio"
                name="fabric"
                checked={filters.fabric === f}
                onChange={() => update({ fabric: f })}
                className="accent-maroon"
              />
              {f}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-maroon mb-2 text-sm uppercase tracking-wide">
          Color
        </h3>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => update({ color: "" })}
            className={`text-xs px-3 py-1.5 rounded-full border ${
              filters.color === ""
                ? "bg-maroon text-white border-maroon"
                : "border-gold-light text-maroon"
            }`}
          >
            All
          </button>
          {COLORS.map((c) => (
            <button
              key={c}
              onClick={() => update({ color: c })}
              className={`text-xs px-3 py-1.5 rounded-full border ${
                filters.color === c
                  ? "bg-maroon text-white border-maroon"
                  : "border-gold-light text-maroon"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-maroon mb-2 text-sm uppercase tracking-wide">
          Price Range
        </h3>
        <div className="flex flex-col gap-1.5">
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="radio"
              name="price"
              checked={filters.minPrice === 0 && filters.maxPrice === 15000}
              onChange={() => update({ minPrice: 0, maxPrice: 15000 })}
              className="accent-maroon"
            />
            All Prices
          </label>
          {PRICE_RANGES.map((range) => (
            <label key={range.label} className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="radio"
                name="price"
                checked={filters.minPrice === range.min && filters.maxPrice === range.max}
                onChange={() => update({ minPrice: range.min, maxPrice: range.max })}
                className="accent-maroon"
              />
              {range.label}
            </label>
          ))}
        </div>
      </div>

      <button
        onClick={reset}
        className="text-sm font-medium text-saffron hover:underline self-start"
      >
        Reset Filters
      </button>
    </div>
  );

  return (
    <>
      {/* Mobile trigger */}
      <button
        onClick={() => setIsOpen(true)}
        className="md:hidden flex items-center gap-2 border border-gold-light rounded-full px-4 py-2 text-sm font-medium text-maroon w-full justify-center mb-4"
      >
        <SlidersHorizontal className="w-4 h-4" />
        Filter & Sort
      </button>

      {/* Desktop sidebar */}
      <aside className="hidden md:block w-64 shrink-0 bg-white border border-gold-light/40 rounded-xl p-4 h-fit sticky top-24">
        {content}
      </aside>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setIsOpen(false)}
          />
          <div className="relative bg-white w-[85%] max-w-sm h-full overflow-y-auto p-4 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl text-maroon">Filter & Sort</h2>
              <button onClick={() => setIsOpen(false)} aria-label="Close filters">
                <X className="w-6 h-6 text-maroon" />
              </button>
            </div>
            {content}
            <button
              onClick={() => setIsOpen(false)}
              className="w-full mt-6 bg-maroon text-white py-3 rounded-full font-medium"
            >
              Apply
            </button>
          </div>
        </div>
      )}
    </>
  );
}
