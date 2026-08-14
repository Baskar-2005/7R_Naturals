import React, { useState } from "react";
import { initialFaqs } from "../data/initialData";
import { ChevronDown, HelpCircle, Search, MessageCircle } from "lucide-react";
import { useStore } from "../context/StoreContext";

export const FaqSection: React.FC = () => {
  const { openWhatsAppOrder } = useStore();
  const [openId, setOpenId] = useState<string | null>("faq-1");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const filteredFaqs = initialFaqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-16 sm:py-24 bg-[#FAF6F0] border-b border-[#F3EFEA]" id="faq-section">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase text-[#C5A059] mb-2">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>CLEAR ANSWERS</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1B3B2B]">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-[#1F2421]/70 mt-2">
            Everything you need to know about our handmade products, custom hampers, and Pan-India shipping.
          </p>

          {/* Search bar inside FAQ */}
          <div className="mt-6 relative max-w-md mx-auto">
            <input
              type="text"
              placeholder="Search questions (e.g. shipping, custom gifts)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#FAF8F5] border border-[#F3EFEA] rounded-full pl-10 pr-4 py-3 text-xs text-[#1F2421] focus:outline-none focus:border-[#1B3B2B] shadow-sm"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-[#FAF8F5] rounded-2xl border border-[#F3EFEA] overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FAF6F0]"
                >
                  <span className="font-serif font-semibold text-base text-[#1B3B2B]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#C5A059] shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-xs sm:text-sm text-[#1F2421]/80 leading-relaxed border-t border-[#F3EFEA]/60 pt-4 animate-fadeIn">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions CTA */}
        <div className="mt-12 bg-[#1B3B2B] text-[#FAF8F5] p-6 rounded-2xl text-center space-y-3">
          <h3 className="font-serif text-lg font-bold">Have a specific question about skin care or hampers?</h3>
          <p className="text-xs text-[#FAF8F5]/80 max-w-lg mx-auto">
            Our boutique team is happy to answer your questions and guide your selection on WhatsApp directly.
          </p>
          <button
            onClick={() => openWhatsAppOrder("general_contact")}
            className="inline-flex items-center gap-2 bg-[#C5A059] text-[#1B3B2B] px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider hover:bg-[#FAF8F5] transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 fill-[#1B3B2B]" />
            <span>Ask Us On WhatsApp</span>
          </button>
        </div>

      </div>
    </section>
  );
};
