import React from "react";
import { useStore } from "../context/StoreContext";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, Gift, ShieldCheck, Heart } from "lucide-react";
const heroImage = "https://images.unsplash.com/photo-1607006344380-b6775a0824a7?auto=format&fit=crop&q=80&w=1000";

export const Hero: React.FC = () => {
  const { setActiveTab, setSelectedCategory } = useStore();

  const handleShopClick = () => {
    setActiveTab("shop");
    setSelectedCategory(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleHamperClick = () => {
    setActiveTab("hampers");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="relative bg-[#FAF8F5] pt-6 pb-16 md:py-20 overflow-hidden border-b border-[#F3EFEA]">
      {/* Subtle organic background gradient glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E8EFEA]/50 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#FAF6F0] rounded-full blur-2xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* LEFT: Editorial Brand Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 space-y-6 text-left"
          >
            {/* Small Brand Label Badge */}
            <div className="inline-flex items-center gap-2 bg-[#F3EFEA] border border-[#E8EFEA] px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase text-[#1B3B2B]">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>7R NATURALS • HANDMADE • THOUGHTFUL • NATURAL</span>
            </div>

            {/* Editorial Heading */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1B3B2B] leading-[1.12] font-semibold tracking-tight">
              Handmade Skincare, <br />
              <span className="italic font-normal text-[#12281D]">Naturally Made</span> for You.
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-[#1F2421]/80 max-w-xl font-normal leading-relaxed">
              Thoughtfully crafted skincare and beautiful customized gifts, made with care in small batches using pure botanical oils, raw herbs, and traditional wisdom.
            </p>

            {/* Call To Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                onClick={handleShopClick}
                className="bg-[#1B3B2B] text-[#FAF8F5] px-7 py-4 rounded-full font-medium text-sm hover:bg-[#12281D] transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer group"
                id="hero-shop-cta"
              >
                <span>Shop Skincare</span>
                <ArrowRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={handleHamperClick}
                className="bg-transparent text-[#1B3B2B] border border-[#1B3B2B]/30 px-7 py-4 rounded-full font-medium text-sm hover:bg-[#F3EFEA] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                id="hero-hamper-cta"
              >
                <Gift className="w-4 h-4 text-[#C5A059]" />
                <span>Explore Gift Hampers</span>
              </button>
            </div>

            {/* Subtle Brand Promise Badges */}
            <div className="pt-6 border-t border-[#F3EFEA] grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-medium text-[#1B3B2B]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>100% Sulfate Free</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Pan India Delivery</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <Sparkles className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Bespoke Gifting</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: High-End Photography Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              
              {/* Main Image Frame with Warm Shadow */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#FAF8F5] aspect-[4/3] sm:aspect-[16/11]">
                <img
                  src={heroImage}
                  alt="7R Naturals Handmade Skincare Composition"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B3B2B]/40 via-transparent to-transparent opacity-60" />
              </div>

              {/* Floating Highlight Card 1: Artisanal Soap */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="absolute -bottom-5 -left-3 sm:left-4 glass-cream p-3.5 rounded-xl border border-[#FAF6F0] shadow-xl max-w-[210px] hidden sm:flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-lg bg-[#1B3B2B] text-[#C5A059] flex items-center justify-center font-serif text-sm font-bold shrink-0">
                  7R
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#1B3B2B] leading-tight">
                    Cold-Processed Soaps
                  </p>
                  <p className="text-[10px] text-[#6B8E7B] mt-0.5">
                    Infused with Kashmiri Saffron
                  </p>
                </div>
              </motion.div>

              {/* Floating Highlight Card 2: Custom Gifting */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="absolute -top-4 -right-3 glass-cream p-3 rounded-xl border border-[#FAF6F0] shadow-xl hidden sm:flex items-center gap-2 text-xs font-semibold text-[#1B3B2B]"
              >
                <Gift className="w-4 h-4 text-[#C5A059]" />
                <span>Custom Gift Hampers</span>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
