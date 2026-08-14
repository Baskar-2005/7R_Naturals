import React from "react";
import { useStore } from "../context/StoreContext";
import { Gift, Check, MessageCircle, Sparkles, Plus, Trash2, Heart } from "lucide-react";

export const CustomHamperBuilder: React.FC = () => {
  const {
    products,
    hamperConfig,
    updateHamperConfig,
    addHamperProduct,
    removeHamperProduct,
    openWhatsAppOrder,
  } = useStore();

  const budgets = [500, 1000, 2000, 3500];
  const occasions = [
    "Birthday Celebration",
    "Anniversary Special",
    "Wedding / Bridal Favor",
    "Festive Greetings",
    "Family Care Package",
    "Self Care Pamper",
  ];

  const hamperStyles = [
    "Classic Botanical Box with Velvet Ribbon",
    "Luxury Rigid Gold Keepsake Chest",
    "Artisanal Jute Basket with Dried Florals",
  ];

  const currentSelectedTotal = hamperConfig.selectedProducts.reduce(
    (acc, p) => acc + p.price,
    0
  );

  const handleWhatsAppCustomize = () => {
    openWhatsAppOrder("custom_hamper", { hamperConfig });
  };

  return (
    <section className="py-16 sm:py-24 bg-[#FAF8F5] border-b border-[#F3EFEA]" id="custom-hamper-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase text-[#C5A059] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>INTERACTIVE GIFT STUDIO</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1B3B2B] font-semibold">
            Make It Personal
          </h2>
          <p className="text-sm sm:text-base text-[#1F2421]/75 mt-3 max-w-xl mx-auto">
            Design a tailor-made handmade skincare hamper for your budget and occasion in 5 easy steps.
          </p>
        </div>

        {/* 5 Process Steps Indicator */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-12">
          {[
            { step: "01", title: "Choose Products" },
            { step: "02", title: "Select Budget" },
            { step: "03", title: "Select Occasion" },
            { step: "04", title: "We Customize" },
            { step: "05", title: "Delivered With Care" },
          ].map((s) => (
            <div
              key={s.step}
              className="bg-[#FAF6F0] p-4 rounded-xl border border-[#F3EFEA] text-center"
            >
              <span className="font-serif text-xl font-bold text-[#C5A059] block">
                {s.step}
              </span>
              <span className="text-xs font-semibold text-[#1B3B2B] block mt-1">
                {s.title}
              </span>
            </div>
          ))}
        </div>

        {/* Builder Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT: Customizer Controls (8 cols) */}
          <div className="lg:col-span-7 space-y-8 bg-[#FAF6F0] p-6 sm:p-8 rounded-3xl border border-[#F3EFEA] shadow-sm">
            
            {/* Step 1: Budget Selector */}
            <div>
              <label className="text-sm font-bold text-[#1B3B2B] uppercase tracking-wider block mb-3 flex items-center justify-between">
                <span>1. Select Your Budget Target</span>
                <span className="text-xs font-normal text-[#6B8E7B]">Target: ₹{hamperConfig.budget}</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {budgets.map((b) => (
                  <button
                    key={b}
                    onClick={() => updateHamperConfig({ budget: b })}
                    className={`py-3 px-4 rounded-2xl font-serif text-lg font-bold transition-all cursor-pointer border ${
                      hamperConfig.budget === b
                        ? "bg-[#1B3B2B] text-[#FAF8F5] border-[#1B3B2B] shadow-sm"
                        : "bg-[#FAF8F5] text-[#1B3B2B] border-[#F3EFEA] hover:bg-[#E8EFEA]"
                    }`}
                  >
                    ₹{b}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Occasion Selector */}
            <div>
              <label className="text-sm font-bold text-[#1B3B2B] uppercase tracking-wider block mb-3">
                2. Select Your Celebration Occasion
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {occasions.map((occ) => (
                  <button
                    key={occ}
                    onClick={() => updateHamperConfig({ occasion: occ })}
                    className={`py-2.5 px-3 rounded-xl text-xs font-semibold text-left transition-all cursor-pointer border ${
                      hamperConfig.occasion === occ
                        ? "bg-[#1B3B2B] text-[#FAF8F5] border-[#1B3B2B]"
                        : "bg-[#FAF8F5] text-[#1F2421]/80 border-[#F3EFEA] hover:bg-[#E8EFEA]"
                    }`}
                  >
                    {occ}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Select Box Finish Style */}
            <div>
              <label className="text-sm font-bold text-[#1B3B2B] uppercase tracking-wider block mb-3">
                3. Choose Hamper Box Presentation
              </label>
              <div className="space-y-2">
                {hamperStyles.map((style) => (
                  <button
                    key={style}
                    onClick={() => updateHamperConfig({ boxStyle: style })}
                    className={`w-full py-3 px-4 rounded-xl text-xs font-semibold text-left flex items-center justify-between transition-all cursor-pointer border ${
                      hamperConfig.boxStyle === style
                        ? "bg-[#1B3B2B] text-[#FAF8F5] border-[#1B3B2B]"
                        : "bg-[#FAF8F5] text-[#1F2421]/80 border-[#F3EFEA] hover:bg-[#E8EFEA]"
                    }`}
                  >
                    <span>{style}</span>
                    {hamperConfig.boxStyle === style && <Check className="w-4 h-4 text-[#C5A059]" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Pick Products */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-bold text-[#1B3B2B] uppercase tracking-wider">
                  4. Add Products To Your Box
                </label>
                <span className="text-xs text-[#6B8E7B]">
                  {hamperConfig.selectedProducts.length} items added
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-1 no-scrollbar">
                {products.map((prod) => {
                  const isSelected = hamperConfig.selectedProducts.some((p) => p.id === prod.id);
                  return (
                    <div
                      key={prod.id}
                      className={`p-3 rounded-xl border flex items-center gap-3 transition-all ${
                        isSelected
                          ? "bg-[#E8EFEA] border-[#1B3B2B]"
                          : "bg-[#FAF8F5] border-[#F3EFEA]"
                      }`}
                    >
                      <img
                        src={prod.images[0]}
                        alt={prod.name}
                        className="w-12 h-12 rounded-lg object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-[#1B3B2B] truncate">{prod.name}</p>
                        <p className="text-[11px] font-serif font-semibold text-[#C5A059]">₹{prod.price}</p>
                      </div>
                      {isSelected ? (
                        <button
                          onClick={() => removeHamperProduct(prod.id)}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          onClick={() => addHamperProduct(prod)}
                          className="p-1.5 bg-[#1B3B2B] text-[#FAF8F5] hover:bg-[#12281D] rounded-lg cursor-pointer"
                          title="Add item"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 5: Personalized Message */}
            <div className="space-y-3 pt-2">
              <label className="text-sm font-bold text-[#1B3B2B] uppercase tracking-wider block">
                5. Recipient Name & Handwritten Gift Note
              </label>
              <input
                type="text"
                placeholder="Recipient Name (e.g. For Dearest Riya)"
                value={hamperConfig.recipientName}
                onChange={(e) => updateHamperConfig({ recipientName: e.target.value })}
                className="w-full bg-[#FAF8F5] border border-[#F3EFEA] rounded-xl px-4 py-2.5 text-xs text-[#1F2421] focus:outline-none focus:border-[#1B3B2B]"
              />
              <textarea
                rows={3}
                placeholder="Write your custom gift message here..."
                value={hamperConfig.giftNote}
                onChange={(e) => updateHamperConfig({ giftNote: e.target.value })}
                className="w-full bg-[#FAF8F5] border border-[#F3EFEA] rounded-xl px-4 py-2.5 text-xs text-[#1F2421] focus:outline-none focus:border-[#1B3B2B]"
              />
            </div>

          </div>

          {/* RIGHT: Live Hamper Preview Card (5 cols) */}
          <div className="lg:col-span-5 sticky top-28 bg-[#1B3B2B] text-[#FAF8F5] p-6 sm:p-8 rounded-3xl shadow-xl space-y-6">
            
            <div className="flex items-center justify-between border-b border-[#2A533E] pb-4">
              <div className="flex items-center gap-2">
                <Gift className="w-5 h-5 text-[#C5A059]" />
                <h3 className="font-serif text-xl font-bold">Your Custom Hamper</h3>
              </div>
              <span className="text-xs bg-[#2A533E] text-[#C5A059] font-bold px-3 py-1 rounded-full">
                {hamperConfig.occasion}
              </span>
            </div>

            {/* Budget Gauge */}
            <div className="bg-[#12281D] p-4 rounded-2xl border border-[#2A533E] space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span>Selected Items Subtotal</span>
                <span className="font-serif text-sm font-bold text-[#C5A059]">₹{currentSelectedTotal}</span>
              </div>
              <div className="w-full bg-[#1B3B2B] h-2 rounded-full overflow-hidden">
                <div
                  className="bg-[#C5A059] h-full transition-all duration-300"
                  style={{
                    width: `${Math.min(100, (currentSelectedTotal / hamperConfig.budget) * 100)}%`,
                  }}
                />
              </div>
              <p className="text-[11px] text-[#6B8E7B]">
                Budget Target: ₹{hamperConfig.budget} ({currentSelectedTotal <= hamperConfig.budget ? "Within Budget" : "Custom Bundle"})
              </p>
            </div>

            {/* Items Included */}
            <div>
              <p className="text-xs font-bold uppercase text-[#C5A059] tracking-wider mb-2">
                Included Products ({hamperConfig.selectedProducts.length})
              </p>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1 no-scrollbar text-xs">
                {hamperConfig.selectedProducts.length === 0 ? (
                  <p className="text-[#6B8E7B] italic">No products selected yet. Pick items on the left!</p>
                ) : (
                  hamperConfig.selectedProducts.map((p) => (
                    <div key={p.id} className="flex justify-between items-center bg-[#12281D] p-2.5 rounded-xl">
                      <span className="font-medium truncate max-w-[200px]">{p.name}</span>
                      <span className="font-serif text-[#C5A059] font-bold">₹{p.price}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Note Preview */}
            <div className="bg-[#12281D] p-4 rounded-2xl border border-[#2A533E] text-xs space-y-1">
              <span className="text-[10px] uppercase font-bold text-[#C5A059] flex items-center gap-1">
                <Heart className="w-3 h-3" /> Parchment Note Message
              </span>
              <p className="italic text-[#FAF8F5]/90">
                "{hamperConfig.giftNote || "With warm wishes & handmade care!"}"
              </p>
              {hamperConfig.recipientName && (
                <p className="text-[10px] text-[#6B8E7B] font-semibold mt-1">
                  For: {hamperConfig.recipientName}
                </p>
              )}
            </div>

            {/* Primary Order WhatsApp CTA */}
            <button
              onClick={handleWhatsAppCustomize}
              className="w-full bg-[#C5A059] text-[#1B3B2B] hover:bg-[#FAF8F5] transition-colors py-4 px-6 rounded-2xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              id="whatsapp-custom-hamper-cta"
            >
              <MessageCircle className="w-4 h-4 fill-[#1B3B2B]" />
              <span>Customize My Gift on WhatsApp</span>
            </button>

            <p className="text-center text-[10px] text-[#6B8E7B]">
              Opens WhatsApp with your pre-filled custom hamper details. No payment required until confirmed.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};
