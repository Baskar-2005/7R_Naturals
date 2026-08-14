import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import { ProductCard } from "./ProductCard";
import { initialCategories } from "../data/initialData";
import { Filter, SlidersHorizontal, Sparkles } from "lucide-react";

export const ShopPage: React.FC = () => {
  const { products, selectedCategory, setSelectedCategory } = useStore();

  const [sortBy, setSortBy] = useState<"featured" | "price-low" | "price-high" | "rating">("featured");
  const [onlyBestsellers, setOnlyBestsellers] = useState(false);

  // Filter products by selectedCategory & bestsellers
  let filteredProducts = products.filter((p) => {
    if (selectedCategory && selectedCategory !== "all") {
      const targetCat = selectedCategory.toLowerCase().trim();
      const pSlug = (p.categorySlug || "").toLowerCase().trim();
      const pCatName = (p.category || "").toLowerCase().trim();
      const pCatSlugFromName = pCatName.replace(/\s+/g, "-");

      const isMatch =
        pSlug === targetCat ||
        pCatName === targetCat ||
        pCatSlugFromName === targetCat ||
        (targetCat === "soaps" && (pSlug === "soaps" || pCatName.includes("soap"))) ||
        (targetCat === "skincare" && (pSlug === "skincare" || pCatName.includes("skin"))) ||
        (targetCat === "tan-care" && (pSlug === "tan-care" || pCatName.includes("tan"))) ||
        (targetCat === "pigmentation-care" && (pSlug === "pigmentation-care" || pCatName.includes("pigment"))) ||
        (targetCat === "gift-hampers" && (pSlug.includes("hamper") || pCatName.includes("hamper") || pCatName.includes("gift"))) ||
        (targetCat === "customized-gifts" && (pSlug.includes("custom") || pCatName.includes("custom") || pCatName.includes("gift") || pCatName.includes("hamper"))) ||
        (targetCat === "hampers" && (pSlug.includes("hamper") || pCatName.includes("hamper") || pCatName.includes("gift")));

      if (!isMatch) {
        return false;
      }
    }
    if (onlyBestsellers && !p.isBestseller) {
      return false;
    }
    return true;
  });

  // Sort products
  if (sortBy === "price-low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  const currentCategoryObj = initialCategories.find((c) => c.slug === selectedCategory);

  return (
    <div className="py-12 sm:py-16 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Banner Header */}
        <div className="bg-[#1B3B2B] text-[#FAF8F5] rounded-3xl p-8 sm:p-12 mb-10 relative overflow-hidden shadow-lg">
          <div className="relative z-10 max-w-2xl space-y-3">
            <span className="text-xs font-bold tracking-widest uppercase text-[#C5A059] block">
              OUR COMPLETE ARTISANAL CATALOG
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold">
              {!selectedCategory || selectedCategory === "all"
                ? "All Handcrafted Collections"
                : currentCategoryObj?.name || "Boutique Products"}
            </h1>
            <p className="text-xs sm:text-sm text-[#FAF8F5]/80 leading-relaxed">
              {currentCategoryObj?.description ||
                "Explore 100% natural handmade cold-processed soaps, skin remedies, facial oils, and curated hampers dispatched across India."}
            </p>
          </div>

          <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-15 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:16px_16px] hidden md:block" />
        </div>

        {/* Filters & Sorting Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10 pb-6 border-b border-[#F3EFEA]">
          
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            {initialCategories.map((cat) => {
              const active = selectedCategory === cat.slug || (!selectedCategory && cat.slug === "all");
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? "bg-[#1B3B2B] text-[#FAF8F5] shadow"
                      : "bg-[#FAF6F0] text-[#1F2421] hover:bg-[#1B3B2B]/10 border border-[#F3EFEA]"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Right Side Options: Bestseller Toggle & Sort Dropdown */}
          <div className="flex items-center gap-4 shrink-0">
            <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-bold text-[#1B3B2B] bg-[#FAF6F0] px-3.5 py-2 rounded-full border border-[#F3EFEA]">
              <input
                type="checkbox"
                checked={onlyBestsellers}
                onChange={(e) => setOnlyBestsellers(e.target.checked)}
                className="rounded text-[#1B3B2B] focus:ring-[#1B3B2B]"
              />
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Bestsellers Only</span>
            </label>

            <div className="flex items-center gap-2 bg-[#FAF6F0] px-3.5 py-2 rounded-full border border-[#F3EFEA]">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#C5A059]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-xs font-bold text-[#1B3B2B] focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured Order</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-[#FAF6F0] rounded-3xl border border-[#F3EFEA] space-y-3">
            <Filter className="w-10 h-10 text-gray-400 mx-auto" />
            <h3 className="font-serif text-lg font-bold text-[#1B3B2B]">
              No products found in this selection.
            </h3>
            <p className="text-xs text-[#1F2421]/60">
              Try turning off filters or selecting a different category.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setOnlyBestsellers(false);
              }}
              className="mt-2 bg-[#1B3B2B] text-[#FAF8F5] text-xs font-bold px-6 py-2.5 rounded-full uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
