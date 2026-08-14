import React from "react";
import { useStore } from "../context/StoreContext";
import { MessageCircle } from "lucide-react";

export const WhatsAppFloat: React.FC = () => {
  const { openWhatsAppOrder, siteConfig } = useStore();

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-40 flex items-center gap-3">
      <div className="hidden sm:flex items-center gap-2 bg-[#1B3B2B] text-[#FAF8F5] px-3.5 py-2 rounded-full text-xs font-semibold shadow-lg border border-[#2A533E] animate-bounce">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span>Chat on WhatsApp</span>
      </div>

      <button
        onClick={() => openWhatsAppOrder("general_contact")}
        className="w-14 h-14 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full flex items-center justify-center shadow-2xl transition-transform hover:scale-110 cursor-pointer border-2 border-white"
        title={`Chat with ${siteConfig.brandName}`}
      >
        <MessageCircle className="w-7 h-7 fill-white text-white" />
      </button>
    </div>
  );
};
