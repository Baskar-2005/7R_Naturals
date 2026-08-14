import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import { MessageCircle, Mail, MapPin, Truck, Instagram, Send } from "lucide-react";

export const ContactSection: React.FC = () => {
  const { siteConfig, openWhatsAppOrder, showToast } = useStore();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      showToast("Please enter your name and phone number.");
      return;
    }

    // Direct to WhatsApp with user form enquiry
    const msg = `Hi ${siteConfig.brandName}! My name is ${form.name} (${form.phone}, ${form.email || "N/A"}). Enquiry: ${form.message || "I would like to inquire about your products."}`;
    openWhatsAppOrder("general_contact", { customMessage: msg });
    showToast("Opening WhatsApp with your enquiry!");
  };

  return (
    <section className="py-16 sm:py-24 bg-[#FAF8F5]" id="contact-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest uppercase text-[#C5A059] block mb-2">
            WE'RE HERE TO HELP
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1B3B2B] font-semibold">
            Get In Touch
          </h2>
          <p className="text-sm text-[#1F2421]/70 mt-3">
            Have questions about custom hampers, corporate gifts, or product ingredients? Send us a message!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: Business Info & Direct WhatsApp (5 cols) */}
          <div className="lg:col-span-5 bg-[#1B3B2B] text-[#FAF8F5] p-8 sm:p-10 rounded-3xl space-y-8 shadow-xl">
            
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059] block mb-1">
                BOUTIQUE STUDIO
              </span>
              <h3 className="font-serif text-2xl font-bold">{siteConfig.brandName}</h3>
              <p className="text-xs text-[#FAF8F5]/80 mt-1">{siteConfig.tagline}</p>
            </div>

            <div className="space-y-5 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#2A533E] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4 text-[#C5A059]" />
                </div>
                <div>
                  <p className="font-semibold text-[#C5A059]">WhatsApp Support</p>
                  <p className="text-[#FAF8F5]/90 mt-0.5">{siteConfig.displayWhatsappNumber}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#2A533E] flex items-center justify-center shrink-0">
                  <Instagram className="w-4 h-4 text-[#C5A059]" />
                </div>
                <div>
                  <p className="font-semibold text-[#C5A059]">Instagram Journey</p>
                  <p className="text-[#FAF8F5]/90 mt-0.5">{siteConfig.instagramHandle}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#2A533E] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#C5A059]" />
                </div>
                <div>
                  <p className="font-semibold text-[#C5A059]">Email Support</p>
                  <p className="text-[#FAF8F5]/90 mt-0.5">{siteConfig.businessEmail}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#2A533E] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#C5A059]" />
                </div>
                <div>
                  <p className="font-semibold text-[#C5A059]">Location</p>
                  <p className="text-[#FAF8F5]/90 mt-0.5">{siteConfig.businessLocation}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#2A533E] flex items-center justify-center shrink-0">
                  <Truck className="w-4 h-4 text-[#C5A059]" />
                </div>
                <div>
                  <p className="font-semibold text-[#C5A059]">Pan India Shipping</p>
                  <p className="text-[#FAF8F5]/90 mt-0.5">{siteConfig.shippingPolicy}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#2A533E]">
              <button
                onClick={() => openWhatsAppOrder("general_contact")}
                className="w-full bg-[#C5A059] text-[#1B3B2B] hover:bg-[#FAF8F5] transition-colors py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <MessageCircle className="w-4 h-4 fill-[#1B3B2B]" />
                <span>Chat Directly on WhatsApp</span>
              </button>
            </div>

          </div>

          {/* RIGHT: Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#FAF6F0] p-8 sm:p-10 rounded-3xl border border-[#F3EFEA] shadow-sm">
            <h3 className="font-serif text-2xl font-semibold text-[#1B3B2B] mb-6">
              Send Us An Enquiry
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-bold uppercase text-[#1B3B2B] block mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ananya Roy"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#F3EFEA] rounded-xl px-4 py-3 text-xs text-[#1F2421] focus:outline-none focus:border-[#1B3B2B]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold uppercase text-[#1B3B2B] block mb-1.5">
                    WhatsApp / Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#F3EFEA] rounded-xl px-4 py-3 text-xs text-[#1F2421] focus:outline-none focus:border-[#1B3B2B]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-[#1B3B2B] block mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="ananya@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-[#F3EFEA] rounded-xl px-4 py-3 text-xs text-[#1F2421] focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-[#1B3B2B] block mb-1.5">
                  Message / Custom Requirement
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us what product or customized hamper options you are interested in..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-[#F3EFEA] rounded-xl px-4 py-3 text-xs text-[#1F2421] focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#1B3B2B] text-[#FAF8F5] hover:bg-[#12281D] py-4 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md transition-colors"
                id="send-enquiry-submit-btn"
              >
                <Send className="w-4 h-4 text-[#C5A059]" />
                <span>Send Enquiry via WhatsApp</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
