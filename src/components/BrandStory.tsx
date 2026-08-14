import React from "react";
import { useStore } from "../context/StoreContext";
import { Heart, Sparkles, Leaf, CheckCircle2 } from "lucide-react";
const storyImage = "https://images.unsplash.com/photo-1607006344380-b6775a0824a7?auto=format&fit=crop&q=80&w=800";

export const BrandStory: React.FC = () => {
  const { setActiveTab } = useStore();

  return (
    <section className="py-16 sm:py-24 bg-[#FAF6F0] border-b border-[#F3EFEA] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT: Imagery with Organic Framing */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#FAF8F5]">
              <img
                src={storyImage}
                alt="7R Naturals Artisanal Handmade Story"
                className="w-full h-full object-cover aspect-[4/3] sm:aspect-[16/12]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12281D]/60 via-transparent to-transparent" />
            </div>

            {/* Floating Story Card */}
            <div className="absolute -bottom-6 -right-4 sm:right-6 glass-cream p-5 rounded-2xl border border-[#FAF6F0] shadow-xl max-w-xs space-y-2 hidden sm:block">
              <div className="flex items-center gap-2 text-[#1B3B2B]">
                <Heart className="w-5 h-5 text-[#C5A059] fill-[#C5A059]" />
                <span className="font-serif font-bold text-sm">Handmade in India</span>
              </div>
              <p className="text-xs text-[#1F2421]/80 leading-relaxed">
                Every soap bar, jar, and gift hamper is handcrafted with slow care and personal dedication.
              </p>
            </div>
          </div>

          {/* RIGHT: Emotional Brand Narrative */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#C5A059] bg-[#E8EFEA] px-3.5 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              <span>THE 7R NATURALS JOURNEY</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1B3B2B] font-semibold leading-tight">
              Made With Nature. <br />
              <span className="italic text-[#12281D] font-normal">Made With Care.</span>
            </h2>

            <p className="text-base text-[#1F2421]/80 leading-relaxed">
              7R Naturals began with a simple home promise: to bring back the purity of handmade skincare and meaningful gifting. In a world flooded with mass-produced chemical skincare, we choose slow, artisanal craftsmanship.
            </p>

            <p className="text-sm text-[#1F2421]/75 leading-relaxed">
              Our cold-processed soaps, herbal face oils, and bespoke gift hampers are formulated without harsh sulfates or synthetic fillers. Each batch is stirred by hand, poured into wooden molds, cured naturally, and wrapped with love.
            </p>

            {/* 3 Core Craftsman Commitments */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#1B3B2B]">Small Artisanal Batches</h4>
                  <p className="text-xs text-[#6B8E7B]">Made fresh to ensure maximum potency of active botanical oils.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#1B3B2B]">Thoughtful & Gift-Ready</h4>
                  <p className="text-xs text-[#6B8E7B]">Customized velvet ribbon gift hampers that make every celebration memorable.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#1B3B2B]">Pan-India Doorstep Delivery</h4>
                  <p className="text-xs text-[#6B8E7B]">Safely packed with sustainable protective materials and personal gift cards.</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={() => {
                  setActiveTab("story");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 bg-[#1B3B2B] text-[#FAF8F5] px-7 py-3.5 rounded-full font-semibold text-xs tracking-wider uppercase hover:bg-[#12281D] transition-colors shadow-sm cursor-pointer"
                id="discover-story-cta"
              >
                <span>Discover Our Story →</span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
