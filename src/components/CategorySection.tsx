import React from "react";
import { useStore } from "../context/StoreContext";
import { ArrowUpRight } from "lucide-react";

export const CategorySection: React.FC = () => {
  const { categories, setActiveTab, setSelectedCategory } = useStore();

  const handleCategorySelect = (categorySlug: string) => {
    setSelectedCategory(categorySlug);
    setActiveTab("shop");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="py-16 sm:py-24 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-[#F3EFEA] pb-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-widest uppercase text-[#C5A059] block mb-2">
              BROWSE OUR COLLECTION
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1B3B2B] font-semibold">
              Find Something Made For You.
            </h2>
          </div>
          <p className="text-sm text-[#1F2421]/70 max-w-sm mt-4 md:mt-0">
            From cold-processed soaps to targeted tan care and bespoke hampers, explore natural formulations crafted for real skin.
          </p>
        </div>

        {/* Asymmetrical Editorial Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {categories.map((cat, idx) => {
            // Asymmetrical column spanning for editorial feel
            let colSpan = "md:col-span-4";
            if (idx === 0) colSpan = "md:col-span-8"; // Featured Skincare large
            if (idx === 1) colSpan = "md:col-span-4"; // Soaps
            if (idx === 2) colSpan = "md:col-span-4"; // Tan Care
            if (idx === 3) colSpan = "md:col-span-4"; // Pigmentation Care
            if (idx === 4) colSpan = "md:col-span-4"; // Gift Hampers
            if (idx === 5) colSpan = "md:col-span-12"; // Full width banner for Customized Gifts

            return (
              <div
                key={cat.id}
                onClick={() => handleCategorySelect(cat.slug)}
                className={`${colSpan} group relative rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 bg-[#FAF6F0] border border-[#F3EFEA] min-h-[280px] sm:min-h-[320px] flex flex-col justify-end p-6 sm:p-8`}
              >
                {/* Background Image with Scale Zoom */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 filter brightness-[0.88] group-hover:brightness-[0.82]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12281D] via-[#12281D]/40 to-transparent" />
                </div>

                {/* Badge if available */}
                {cat.badge && (
                  <div className="absolute top-4 left-4 z-10 bg-[#FAF8F5]/90 backdrop-blur-md text-[#1B3B2B] text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    {cat.badge}
                  </div>
                )}

                {/* Explore Icon Top Right */}
                <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#FAF8F5]/80 backdrop-blur-md text-[#1B3B2B] flex items-center justify-center group-hover:bg-[#1B3B2B] group-hover:text-[#FAF8F5] transition-colors duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </div>

                {/* Content Overlay */}
                <div className="relative z-10 text-[#FAF8F5] space-y-2">
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-white group-hover:text-[#C5A059] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#FAF8F5]/80 max-w-md line-clamp-2 font-normal">
                    {cat.description}
                  </p>
                  <div className="pt-2 flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#C5A059] group-hover:translate-x-1 transition-transform">
                    <span>Explore Collection</span>
                    <span>→</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
