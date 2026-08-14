import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import { X, Star, ShoppingBag, MessageCircle, Check, Sparkles, Shield, Heart } from "lucide-react";

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    openWhatsAppOrder,
    favorites,
    toggleFavorite,
  } = useStore();

  const [quantity, setQuantity] = useState(1);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(0);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const isFav = favorites.includes(product.id);
  const selectedOption = product.options ? product.options[selectedOptionIndex] : null;

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedOption || undefined);
  };

  const handleBuyNowWhatsApp = () => {
    openWhatsAppOrder("single_product", {
      product,
      quantity,
      selectedOption: selectedOption || undefined,
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-10 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity"
        onClick={() => setQuickViewProduct(null)}
      />

      {/* Modal Container */}
      <div className="relative bg-[#FAF8F5] rounded-3xl max-w-3xl w-full shadow-2xl border border-[#F3EFEA] overflow-hidden z-10 my-auto animate-fadeIn">
        
        {/* Close Button */}
        <button
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-[#1B3B2B] shadow flex items-center justify-center transition-transform hover:scale-110 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Image Column */}
          <div className="relative bg-[#FAF6F0] p-6 sm:p-8 flex items-center justify-center border-b md:border-b-0 md:border-r border-[#F3EFEA]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full max-h-[380px] object-cover rounded-2xl shadow-md"
              referrerPolicy="no-referrer"
            />

            {/* Badges */}
            <div className="absolute top-6 left-6 flex flex-col gap-1.5">
              {product.isBestseller && (
                <span className="bg-[#1B3B2B] text-[#C5A059] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                  ★ Bestseller
                </span>
              )}
              {product.badge && (
                <span className="bg-[#C5A059] text-[#1B3B2B] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Favorite Button */}
            <button
              onClick={() => toggleFavorite(product.id)}
              className="absolute bottom-6 right-6 p-2.5 bg-white/90 rounded-full text-rose-500 shadow hover:bg-white transition-transform hover:scale-110 cursor-pointer"
            >
              <Heart className={`w-4 h-4 ${isFav ? "fill-rose-500" : ""}`} />
            </button>
          </div>

          {/* Details Column */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-5">
            
            <div className="space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#6B8E7B] block">
                ARTISANAL SKINCARE • {product.category.toUpperCase()}
              </span>

              <h2 className="font-serif text-2xl font-bold text-[#1B3B2B]">
                {product.name}
              </h2>

              {/* Price & Rating */}
              <div className="flex items-center justify-between border-b border-[#F3EFEA] pb-3">
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold text-[#1B3B2B]">
                    ₹{product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-xs text-gray-400 line-through">
                      ₹{product.originalPrice}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1 bg-[#FAF6F0] px-2.5 py-1 rounded-full border border-[#F3EFEA]">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-xs font-bold text-[#1B3B2B]">{product.rating}</span>
                  <span className="text-[10px] text-gray-500">({product.reviewsCount})</span>
                </div>
              </div>

              <p className="text-xs text-[#1F2421]/80 leading-relaxed">
                {product.description}
              </p>

              {/* Options / Weight selector */}
              {product.options && product.options.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#1B3B2B]">
                    Select Weight / Variant:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.options.map((opt, idx) => (
                      <button
                        key={opt}
                        onClick={() => setSelectedOptionIndex(idx)}
                        className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-colors cursor-pointer ${
                          selectedOptionIndex === idx
                            ? "bg-[#1B3B2B] text-[#FAF8F5] border-[#1B3B2B]"
                            : "bg-white text-[#1F2421] border-[#E0D8CE] hover:border-[#1B3B2B]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Ingredients list */}
              {product.ingredients && product.ingredients.length > 0 && (
                <div className="pt-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#1B3B2B] flex items-center gap-1 mb-1">
                    <Sparkles className="w-3 h-3 text-[#C5A059]" />
                    <span>Key Ingredients:</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {product.ingredients.map((ing) => (
                      <span
                        key={ing}
                        className="text-[10px] bg-[#FAF6F0] text-[#1B3B2B] border border-[#F3EFEA] px-2 py-0.5 rounded-md font-medium"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Benefits */}
              {product.benefits && (
                <div className="space-y-1 pt-1">
                  {product.benefits.slice(0, 3).map((ben, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-xs text-[#1F2421]/80">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{ben}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quantity and CTA Buttons */}
            <div className="space-y-3 pt-3 border-t border-[#F3EFEA]">
              
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold uppercase text-[#1B3B2B]">Quantity:</span>
                <div className="flex items-center border border-[#E0D8CE] bg-white rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-2.5 py-1 text-xs hover:bg-gray-100 font-bold"
                  >
                    -
                  </button>
                  <span className="px-3 text-xs font-bold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-2.5 py-1 text-xs hover:bg-gray-100 font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={handleAddToCart}
                  className="bg-[#1B3B2B] hover:bg-[#12281D] text-[#FAF8F5] py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shadow transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Add To Cart</span>
                </button>

                <button
                  onClick={handleBuyNowWhatsApp}
                  className="bg-[#25D366] hover:bg-[#20bd5a] text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shadow transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-white" />
                  <span>WhatsApp Buy</span>
                </button>
              </div>

              <p className="text-[10px] text-center text-[#6B8E7B] flex items-center justify-center gap-1">
                <Shield className="w-3 h-3 text-emerald-600" />
                <span>Pan India Courier • Freshly Made On Order</span>
              </p>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
