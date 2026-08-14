import React from "react";
import { useStore } from "../context/StoreContext";
import { MessageCircle, Settings, Truck, Sparkles } from "lucide-react";

export const AnnouncementBar: React.FC = () => {
  const { siteConfig, setIsConfigOpen, openWhatsAppOrder } = useStore();

  return (
    <div className="bg-[#12281D] text-[#FAF8F5] py-2 px-4 text-[11px] sm:text-xs font-medium border-b border-[#1B3B2B]">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Left message */}
        <div className="flex items-center gap-2 overflow-hidden truncate">
          <span className="bg-[#C5A059] text-[#1B3B2B] text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shrink-0">
            OFFER
          </span>
          <span className="truncate">
            ✨ Free Gift Box on orders above ₹999 • Use code <strong className="text-[#C5A059]">WELCOME10</strong>
          </span>
        </div>

        {/* Right action links */}
        <div className="flex items-center gap-4 shrink-0 text-[11px]">
          <div className="hidden md:flex items-center gap-1.5 text-[#C5A059]">
            <Truck className="w-3.5 h-3.5" />
            <span>Pan India Delivery</span>
          </div>

          <button
            onClick={() => openWhatsAppOrder("general_contact")}
            className="hover:text-[#C5A059] transition-colors inline-flex items-center gap-1 cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
            <span>{siteConfig.displayWhatsappNumber}</span>
          </button>

          <button
            onClick={() => setIsConfigOpen(true)}
            className="text-[#FAF8F5]/60 hover:text-[#C5A059] transition-colors p-1 cursor-pointer"
            title="Store Admin Settings"
          >
            <Settings className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
