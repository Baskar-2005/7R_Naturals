import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import { Search, X, ShoppingBag, ArrowRight } from "lucide-react";

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, products, setQuickViewProduct, addToCart } = useStore();
  const [query, setQuery] = useState("");

  if (!isSearchOpen) return null;

  const popularSearches = [
    "Pigmentation Soap",
    "Tan Care",
    "Goat Milk",
    "Body Scrub",
    "Gift Hamper",
    "Kumkumadi Oil",
  ];

  const results = query.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.ingredients?.some((ing) => ing.toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-10 flex items-start justify-center pt-20">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={() => setIsSearchOpen(false)}
      />

      <div className="relative bg-[#FAF8F5] rounded-3xl max-w-2xl w-full shadow-2xl border border-[#F3EFEA] overflow-hidden z-10 p-6 space-y-6 animate-fadeIn">
        
        {/* Header Search Input */}
        <div className="relative flex items-center border-b-2 border-[#1B3B2B] pb-2">
          <Search className="w-5 h-5 text-[#C5A059] shrink-0 mr-3" />
          <input
            type="text"
            autoFocus
            placeholder="Search natural soaps, tan care, hampers, ingredients..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm sm:text-base text-[#1F2421] font-medium placeholder-gray-400 focus:outline-none"
          />
          <button
            onClick={() => setIsSearchOpen(false)}
            className="p-1 hover:bg-[#FAF6F0] rounded-full text-gray-500 hover:text-[#1B3B2B] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Popular Tags */}
        {!query && (
          <div className="space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B8E7B] block">
              Popular Searches
            </span>
            <div className="flex flex-wrap gap-2">
              {popularSearches.map((term) => (
                <button
                  key={term}
                  onClick={() => setQuery(term)}
                  className="bg-[#FAF6F0] hover:bg-[#1B3B2B] hover:text-[#FAF8F5] text-[#1B3B2B] border border-[#F3EFEA] px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search Results */}
        {query && (
          <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#1B3B2B]">
                Found {results.length} results for "{query}"
              </span>
            </div>

            {results.length === 0 ? (
              <div className="text-center py-10 space-y-2">
                <p className="text-sm font-serif font-bold text-[#1B3B2B]">
                  No matching products found.
                </p>
                <p className="text-xs text-[#1F2421]/60">
                  Try searching for ingredients like "turmeric", "saffron", "milk", or categories like "soaps".
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {results.map((prod) => (
                  <div
                    key={prod.id}
                    className="bg-[#FAF6F0] p-3 rounded-2xl border border-[#F3EFEA] flex items-center justify-between gap-4 hover:border-[#C5A059] transition-colors"
                  >
                    <div
                      className="flex items-center gap-3 cursor-pointer flex-1 min-w-0"
                      onClick={() => {
                        setQuickViewProduct(prod);
                        setIsSearchOpen(false);
                      }}
                    >
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="w-14 h-14 object-cover rounded-xl bg-white border border-[#F3EFEA] shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0">
                        <span className="text-[9px] font-bold uppercase text-[#6B8E7B] block">
                          {prod.category}
                        </span>
                        <h5 className="font-serif text-xs sm:text-sm font-bold text-[#1B3B2B] truncate">
                          {prod.name}
                        </h5>
                        <p className="text-xs font-semibold text-[#1B3B2B] mt-0.5">
                          ₹{prod.price}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setQuickViewProduct(prod);
                          setIsSearchOpen(false);
                        }}
                        className="text-xs text-[#1B3B2B] font-bold hover:text-[#C5A059] px-2 py-1 flex items-center gap-1"
                      >
                        <span>View</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => {
                          addToCart(prod, 1);
                        }}
                        className="bg-[#1B3B2B] hover:bg-[#12281D] text-[#FAF8F5] p-2 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                        title="Add to Cart"
                      >
                        <ShoppingBag className="w-3.5 h-3.5 text-[#C5A059]" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
