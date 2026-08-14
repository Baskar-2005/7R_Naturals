import React from "react";
import { Product } from "../types";
import { useStore } from "../context/StoreContext";
import { Eye, Heart, ShoppingBag, Star, MessageCircle } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    setQuickViewProduct,
    setSelectedProductDetail,
    openWhatsAppOrder,
  } = useStore();

  const isLiked = isInWishlist(product.id);

  return (
    <div className="group bg-[#FAF6F0] rounded-2xl border border-[#F3EFEA] overflow-hidden flex flex-col justify-between hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative">
      
      {/* Top Media Thumbnail Area */}
      <div className="relative aspect-[4/3] sm:aspect-square overflow-hidden bg-[#F3EFEA] cursor-pointer">
        
        {/* Main Product Image */}
        <img
          src={product.images[0]}
          alt={product.name}
          onClick={() => setSelectedProductDetail(product)}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />

        {/* Hover Secondary Image if available */}
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={`${product.name} secondary view`}
            onClick={() => setSelectedProductDetail(product)}
            className="w-full h-full object-cover object-center absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            referrerPolicy="no-referrer"
          />
        )}

        {/* Badges: Best Seller / New / Discount */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {product.isBestSeller && (
            <span className="bg-[#1B3B2B] text-[#FAF8F5] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
              Bestseller
            </span>
          )}
          {product.comparePrice && product.comparePrice > product.price && (
            <span className="bg-[#C5A059] text-[#FAF8F5] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
              SAVE ₹{product.comparePrice - product.price}
            </span>
          )}
        </div>

        {/* Top Right Actions: Wishlist & Quick View */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
          <button
            onClick={() => toggleWishlist(product)}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer shadow-sm ${
              isLiked
                ? "bg-red-50 text-red-600 border border-red-200"
                : "bg-[#FAF8F5]/90 text-[#1F2421] hover:bg-[#1B3B2B] hover:text-[#FAF8F5]"
            }`}
            title="Add to Wishlist"
          >
            <Heart className={`w-4 h-4 ${isLiked ? "fill-red-600" : ""}`} />
          </button>

          <button
            onClick={() => setQuickViewProduct(product)}
            className="w-9 h-9 rounded-full bg-[#FAF8F5]/90 text-[#1F2421] hover:bg-[#1B3B2B] hover:text-[#FAF8F5] flex items-center justify-center transition-all duration-300 cursor-pointer shadow-sm opacity-90 sm:opacity-0 group-hover:opacity-100"
            title="Quick View"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Card Content & Details */}
      <div className="p-5 flex flex-col flex-1 justify-between space-y-4">
        
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-[11px] font-bold tracking-wider uppercase text-[#6B8E7B]">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-amber-600 text-xs font-semibold">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-gray-400 text-[10px]">({product.reviewCount})</span>
            </div>
          </div>

          {/* Product Title */}
          <h3
            onClick={() => setSelectedProductDetail(product)}
            className="font-serif text-lg font-semibold text-[#1B3B2B] hover:text-[#C5A059] transition-colors line-clamp-1 cursor-pointer"
          >
            {product.name}
          </h3>

          {/* Short Description */}
          <p className="text-xs text-[#1F2421]/70 line-clamp-2 mt-1 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        {/* Pricing & CTA Buttons */}
        <div className="pt-2 border-t border-[#F3EFEA] space-y-3">
          
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-xl font-bold text-[#1B3B2B]">
              ₹{product.price}
            </span>
            {product.comparePrice && (
              <span className="text-xs text-gray-400 line-through">
                ₹{product.comparePrice}
              </span>
            )}
            {product.netWeight && (
              <span className="text-[10px] text-[#6B8E7B] ml-auto font-medium">
                {product.netWeight}
              </span>
            )}
          </div>

          {/* Action Row: Add to Cart + WhatsApp Order */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={() => addToCart(product, 1)}
              className="w-full bg-[#1B3B2B] text-[#FAF8F5] text-xs font-semibold py-2.5 px-3 rounded-xl hover:bg-[#12281D] transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
              id={`add-to-cart-${product.id}`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Add to Cart</span>
            </button>

            <button
              onClick={() => openWhatsAppOrder("product_order", { product, quantity: 1 })}
              className="w-full bg-emerald-50 text-emerald-900 border border-emerald-200 text-xs font-semibold py-2.5 px-2 rounded-xl hover:bg-emerald-100 transition-colors flex items-center justify-center gap-1 cursor-pointer"
              id={`whatsapp-order-${product.id}`}
              title="Order directly on WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>WhatsApp</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
