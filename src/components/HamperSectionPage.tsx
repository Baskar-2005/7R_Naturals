import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import { CustomHamperBuilder } from "./CustomHamperBuilder";
import { ProductCard } from "./ProductCard";
import { Gift, Sparkles, MessageCircle, Heart, CheckCircle2 } from "lucide-react";

export const HamperSectionPage: React.FC = () => {
  const { products, openWhatsAppOrder } = useStore();
  const [mode, setMode] = useState<"builder" | "premade">("builder");

  const premadeHampers = products.filter((p) => p.category === "hampers");

  return (
    <div className="py-12 sm:py-16 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header Hero */}
        <div className="bg-[#1B3B2B] text-[#FAF8F5] rounded-3xl p-8 sm:p-12 text-center max-w-4xl mx-auto relative overflow-hidden shadow-xl space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-[#C5A059] text-[#1B3B2B] px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mx-auto">
            <Gift className="w-3.5 h-3.5" />
            <span>EXQUISITE ARTISANAL GIFTING</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-semibold">
            Custom & Curated Gift Hampers
          </h1>

          <p className="text-xs sm:text-sm text-[#FAF8F5]/80 max-w-2xl mx-auto leading-relaxed">
            Whether for weddings, corporate tokens, anniversaries, or self-care treats, build your custom gift box or select from our pre-curated bestseller hampers.
          </p>

          {/* Switcher Buttons */}
          <div className="pt-4 flex items-center justify-center gap-3">
            <button
              onClick={() => setMode("builder")}
              className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                mode === "builder"
                  ? "bg-[#C5A059] text-[#1B3B2B] shadow-md"
                  : "bg-[#2A533E] text-[#FAF8F5] hover:bg-[#34664c]"
              }`}
            >
              ✨ Build Custom Gift Box
            </button>
            <button
              onClick={() => setMode("premade")}
              className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                mode === "premade"
                  ? "bg-[#C5A059] text-[#1B3B2B] shadow-md"
                  : "bg-[#2A533E] text-[#FAF8F5] hover:bg-[#34664c]"
              }`}
            >
              🎁 Ready Gift Hampers ({premadeHampers.length})
            </button>
          </div>
        </div>

        {/* Dynamic Display */}
        {mode === "builder" ? (
          <CustomHamperBuilder />
        ) : (
          <div className="space-y-8">
            <div className="text-center max-w-xl mx-auto">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B3B2B]">
                Pre-Curated Bestseller Hampers
              </h2>
              <p className="text-xs text-[#1F2421]/70 mt-1">
                Handpicked collections packaged in luxury pine wood boxes with dried botanical decorations.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {premadeHampers.map((hamper) => (
                <ProductCard key={hamper.id} product={hamper} />
              ))}
            </div>

            {/* Corporate bulk orders CTA */}
            <div className="bg-[#FAF6F0] border border-[#F3EFEA] p-8 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center sm:text-left">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059] block">
                  CORPORATE & WEDDING BULK ORDERS
                </span>
                <h3 className="font-serif text-xl font-bold text-[#1B3B2B]">
                  Need 20+ Custom Hampers for an Event?
                </h3>
                <p className="text-xs text-[#1F2421]/75 max-w-lg">
                  We specialize in customized wedding return favors, corporate tokens, baby shower hampers with customized greeting tags and branding options.
                </p>
              </div>

              <button
                onClick={() =>
                  openWhatsAppOrder("general_contact", {
                    customMessage:
                      "Hi 7R Naturals! I want to inquire about bulk corporate/wedding hamper customization.",
                  })
                }
                className="bg-[#1B3B2B] text-[#FAF8F5] hover:bg-[#12281D] px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider shrink-0 flex items-center gap-2 cursor-pointer shadow"
              >
                <MessageCircle className="w-4 h-4 text-[#C5A059]" />
                <span>Discuss Bulk Orders</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
