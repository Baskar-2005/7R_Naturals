import React from "react";
import { HeartHandshake, Leaf, Gift, Truck } from "lucide-react";

export const TrustBar: React.FC = () => {
  const points = [
    {
      icon: HeartHandshake,
      title: "HANDMADE WITH CARE",
      subtitle: "Small artisanal batches",
    },
    {
      icon: Leaf,
      title: "NATURAL-INSPIRED",
      subtitle: "Raw plant oils & botanicals",
    },
    {
      icon: Gift,
      title: "CUSTOMIZED GIFTS",
      subtitle: "Personalized cards & hampers",
    },
    {
      icon: Truck,
      title: "PAN INDIA SHIPPING",
      subtitle: "Safe doorstep delivery",
    },
  ];

  return (
    <section className="bg-[#FAF6F0] border-b border-[#F3EFEA] py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {points.map((point, index) => {
            const IconComponent = point.icon;
            return (
              <div
                key={index}
                className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 group"
              >
                <div className="w-10 h-10 rounded-full bg-[#E8EFEA] text-[#1B3B2B] flex items-center justify-center shrink-0 group-hover:bg-[#1B3B2B] group-hover:text-[#FAF8F5] transition-colors duration-300">
                  <IconComponent className="w-4 h-4 text-[#C5A059]" />
                </div>
                <div>
                  <h3 className="text-xs font-bold tracking-wider uppercase text-[#1B3B2B] font-sans">
                    {point.title}
                  </h3>
                  <p className="text-[11px] text-[#6B8E7B] mt-0.5">
                    {point.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
