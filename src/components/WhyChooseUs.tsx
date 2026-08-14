import React from "react";
import { Sparkles, Heart, Leaf, UserCheck, Gift, Truck } from "lucide-react";

export const WhyChooseUs: React.FC = () => {
  const reasons = [
    {
      icon: Heart,
      title: "Handmade",
      description: "Poured and crafted by hand in small batches to preserve nutrient integrity.",
    },
    {
      icon: Sparkles,
      title: "Carefully Crafted",
      description: "Formulated with precise traditional proportions for gentle, comforting daily use.",
    },
    {
      icon: Leaf,
      title: "Natural-Inspired",
      description: "Free from harsh parabens, sulfates, and synthetic dye fillers.",
    },
    {
      icon: UserCheck,
      title: "Personalized",
      description: "Customized formulations, budget options, and handwritten greeting cards.",
    },
    {
      icon: Gift,
      title: "Gift-Ready",
      description: "Elegantly presented in rigid keepsake boxes with velvet ribbon finishes.",
    },
    {
      icon: Truck,
      title: "Pan India Delivery",
      description: "Reliable doorstep shipping across all pin codes in India.",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#FAF8F5] border-b border-[#F3EFEA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest uppercase text-[#C5A059] block mb-2">
            OUR BOTANICAL PHILOSOPHY
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1B3B2B] font-semibold">
            Why Handmade Feels Different.
          </h2>
          <p className="text-sm text-[#1F2421]/70 mt-3">
            Pure ingredients, authentic formulation, and personal warmth in every package we dispatch.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {reasons.map((item, index) => {
            const IconComp = item.icon;
            return (
              <div
                key={index}
                className="bg-[#FAF6F0] p-8 rounded-2xl border border-[#F3EFEA] hover:border-[#1B3B2B]/30 hover:shadow-lg transition-all duration-300 space-y-4 text-left group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#E8EFEA] text-[#1B3B2B] flex items-center justify-center group-hover:bg-[#1B3B2B] group-hover:text-[#FAF8F5] transition-colors duration-300">
                  <IconComp className="w-6 h-6 text-[#C5A059]" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#1B3B2B]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#1F2421]/75 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
