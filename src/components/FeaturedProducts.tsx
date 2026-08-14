import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import { ProductCard } from "./ProductCard";
import { ArrowRight, Sparkles } from "lucide-react";

export const FeaturedProducts: React.FC = () => {
  const { products, setActiveTab, setSelectedCategory } = useStore();
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const categoriesFilter = ["All", "Soaps", "Skincare", "Tan Care", "Pigmentation Care", "Gift Hampers"];

  const filteredProducts = activeFilter === "All"
    ? products
    : products.filter((p) => p.category === activeFilter);

  const handleSeeAllClick = () => {
    setActiveTab("shop");
    setSelectedCategory(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="py-16 sm:py-24 bg-[#FAF8F5] border-b border-[#F3EFEA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase text-[#C5A059] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CURATED FORMULATIONS</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1B3B2B] font-semibold">
            Handmade Favorites
          </h2>
          <p className="text-sm sm:text-base text-[#1F2421]/70 mt-3 max-w-xl mx-auto">
            Thoughtfully made for everyday care and beautiful gifting, using pure plant oils and authentic botanical ingredients.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {categoriesFilter.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-300 cursor-pointer ${
                activeFilter === cat
                  ? "bg-[#1B3B2B] text-[#FAF8F5] shadow-md"
                  : "bg-[#FAF6F0] text-[#1F2421]/80 hover:bg-[#F3EFEA] border border-[#F3EFEA]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {filteredProducts.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <button
            onClick={handleSeeAllClick}
            className="inline-flex items-center gap-2 bg-transparent text-[#1B3B2B] border border-[#1B3B2B] px-8 py-3.5 rounded-full font-semibold text-xs tracking-wider uppercase hover:bg-[#1B3B2B] hover:text-[#FAF8F5] transition-all duration-300 cursor-pointer shadow-sm"
          >
            <span>Explore All {products.length} Products</span>
            <ArrowRight className="w-4 h-4 text-[#C5A059]" />
          </button>
        </div>

      </div>
    </section>
  );
};
