import React from "react";
import { useStore } from "../context/StoreContext";
import { Sparkles, Heart, Shield, Leaf, MessageCircle, ArrowRight } from "lucide-react";

export const OurStoryPage: React.FC = () => {
  const { siteConfig, openWhatsAppOrder, setActiveTab } = useStore();

  const ingredients = [
    {
      name: "Fresh Farm Goat Milk",
      desc: "Rich in lactic acid and naturally gentle pH that deeply moisturizes without stripping skin.",
      image: "https://images.unsplash.com/photo-1527153857715-3904f1b8a1f3?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Kashmiri Kesar (Saffron)",
      desc: "Known for centuries for brightening skin tone, reducing dark spots, and adding a natural glow.",
      image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Activated Coconut Charcoal",
      desc: "Draws out deep impurites, excess sebum, and environmental pollution from pores.",
      image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Pure Cold-Pressed Oils",
      desc: "Raw cold-pressed sesame, almond, and virgin coconut oils loaded with Vitamin E.",
      image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=600",
    },
  ];

  return (
    <div className="py-12 sm:py-20 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Hero Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold tracking-widest uppercase text-[#C5A059] block">
              OUR JOURNEY & PHILOSOPHY
            </span>

            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1B3B2B] leading-tight">
              Pure, Honest, Handcrafted Skincare from Our Studio to Your Home
            </h1>

            <p className="text-xs sm:text-sm text-[#1F2421]/80 leading-relaxed">
              At {siteConfig.brandName}, we believe daily skincare should be a calming, sensory ritual rather than a harsh chemical routine. Every soap bar, face oil, and body scrub is meticulously made in small batches with cold-processed natural oils and traditional herbs.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="bg-[#FAF6F0] p-4 rounded-2xl border border-[#F3EFEA]">
                <h4 className="font-serif text-2xl font-bold text-[#1B3B2B]">100%</h4>
                <p className="text-[11px] text-[#6B8E7B] font-medium">Free from Sulfates & Parabens</p>
              </div>
              <div className="bg-[#FAF6F0] p-4 rounded-2xl border border-[#F3EFEA]">
                <h4 className="font-serif text-2xl font-bold text-[#1B3B2B]">Cold-Process</h4>
                <p className="text-[11px] text-[#6B8E7B] font-medium">Cured naturally for 4-6 weeks</p>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-4">
              <button
                onClick={() => setActiveTab("shop")}
                className="bg-[#1B3B2B] text-[#FAF8F5] hover:bg-[#12281D] px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer shadow"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="w-4 h-4 text-[#C5A059]" />
              </button>

              <button
                onClick={() => openWhatsAppOrder("general_contact")}
                className="bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>Chat with Maker</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="aspect-4/3 rounded-3xl overflow-hidden border border-[#F3EFEA] shadow-xl relative">
              <img
                src="https://images.unsplash.com/photo-1607006344380-b6775a0824a7?auto=format&fit=crop&q=80&w=1000"
                alt="7R Naturals Artisan Soap Making"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12281D]/80 via-transparent to-transparent flex items-end p-8 text-white">
                <div>
                  <p className="font-serif text-lg font-bold">Hand poured with intention</p>
                  <p className="text-xs text-[#FAF8F5]/80">Crafted with goat milk, essential oils, and botanical extracts</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ingredients Spotlight */}
        <div className="space-y-10">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">
              RAW & POTENT
            </span>
            <h2 className="font-serif text-3xl font-semibold text-[#1B3B2B]">
              Key Natural Ingredients
            </h2>
            <p className="text-xs text-[#1F2421]/70">
              We select raw ingredients known in traditional Indian remedies for their skin benefits.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ingredients.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#FAF6F0] rounded-2xl border border-[#F3EFEA] p-5 space-y-4 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="aspect-square rounded-xl overflow-hidden bg-white border border-[#F3EFEA]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-base text-[#1B3B2B]">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#1F2421]/75 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
