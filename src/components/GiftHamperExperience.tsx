import React from "react";
import { useStore } from "../context/StoreContext";
import { Gift, Sparkles, Heart, ArrowRight } from "lucide-react";
const hamperImg = "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=800";

export const GiftHamperExperience: React.FC = () => {
  const { setActiveTab } = useStore();

  const occasions = [
    { name: "Birthday", emoji: "🎂", desc: "Thoughtful skincare care boxes for glowing birthdays." },
    { name: "Anniversary", emoji: "💍", desc: "Romantic pampering sets with customized velvet ribbons." },
    { name: "Wedding Favors", emoji: "✨", desc: "Bespoke bridesmaid & guest hamper collections." },
    { name: "Festive Joy", emoji: "🪔", desc: "Traditional Diwali & Rakhi botanical gifting." },
    { name: "Family & Friends", emoji: "💝", desc: "Warm care packages delivered across India." },
    { name: "Self Care Treat", emoji: "🌿", desc: "Personal weekend spa indulgence hampers." },
  ];

  const handleCustomClick = () => {
    setActiveTab("custom-builder");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="py-16 sm:py-24 bg-[#FAF6F0] border-b border-[#F3EFEA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Full Width Feature Banner */}
        <div className="bg-[#1B3B2B] rounded-3xl text-[#FAF8F5] p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
          {/* Background Decor Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#2A533E]/50 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            
            {/* LEFT: Headline & Story */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 bg-[#FAF8F5]/10 border border-[#C5A059]/40 text-[#C5A059] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
                <Gift className="w-3.5 h-3.5" />
                <span>ARTISANAL GIFTING EXPERIENCE</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-white">
                Thoughtful Gifts, <br />
                <span className="italic font-normal text-[#C5A059]">Made Beautiful.</span>
              </h2>

              <p className="text-sm sm:text-base text-[#FAF8F5]/85 max-w-xl font-normal leading-relaxed">
                Create meaningful moments with customized handmade gift hampers for every occasion. Packaged in rigid cream keepsake boxes, tied with velvet ribbons, and delivered with handwritten gift notes across India.
              </p>

              {/* Occasion Chips */}
              <div className="pt-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#C5A059] mb-3">
                  GIFTING FOR EVERY CELEBRATION:
                </p>
                <div className="flex flex-wrap gap-2">
                  {occasions.map((occ) => (
                    <span
                      key={occ.name}
                      className="bg-[#FAF8F5]/10 border border-[#FAF8F5]/20 text-[#FAF8F5] text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5"
                    >
                      <span>{occ.emoji}</span>
                      <span>{occ.name}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleCustomClick}
                  className="bg-[#C5A059] text-[#1B3B2B] px-8 py-4 rounded-full font-bold text-xs uppercase tracking-wider hover:bg-[#FAF8F5] transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  id="create-hamper-banner-cta"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Create Your Custom Hamper →</span>
                </button>
              </div>
            </div>

            {/* RIGHT: High End Hamper Photo */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border-4 border-[#FAF8F5]/20 shadow-2xl aspect-square">
                <img
                  src={hamperImg}
                  alt="7R Naturals Luxury Gift Hamper"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating Gift Tag */}
              <div className="absolute -bottom-4 -left-4 glass-cream p-4 rounded-xl border border-[#FAF6F0] shadow-xl text-[#1B3B2B] max-w-[220px]">
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  <Heart className="w-4 h-4 text-[#C5A059] fill-[#C5A059]" />
                  <span>Handwritten Card Included</span>
                </div>
                <p className="text-[11px] text-[#6B8E7B] mt-1 leading-tight">
                  We write your personalized message on authentic parchment cards.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
