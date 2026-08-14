import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import { X, Settings, Save, RefreshCw, MessageCircle, Instagram, MapPin, Mail, Plus } from "lucide-react";

export const StoreOwnerConfigModal: React.FC = () => {
  const {
    isConfigOpen,
    setIsConfigOpen,
    siteConfig,
    updateSiteConfig,
    resetToDefault,
    showToast,
    addProduct,
  } = useStore();

  const [form, setForm] = useState({ ...siteConfig });
  const [activeTab, setActiveTab] = useState<"general" | "add_product">("general");

  // New Product State
  const [newProd, setNewProd] = useState({
    name: "",
    category: "soaps",
    price: 199,
    originalPrice: 249,
    image: "https://images.unsplash.com/photo-1607006344380-b6775a0824a7?auto=format&fit=crop&q=80&w=800",
    description: "",
    ingredients: "Goat Milk, Saffron, Organic Glycerin",
    benefits: "Glowing Skin, Tan Removal",
    options: "100g, 200g Box",
    badge: "New Arrival",
    isBestseller: true,
  });

  if (!isConfigOpen) return null;

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteConfig(form);
    showToast("Store settings updated successfully!");
    setIsConfigOpen(false);
  };

  const handleAddProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProd.name || !newProd.price) {
      showToast("Please enter product name and price.");
      return;
    }

    const createdProd = {
      id: `custom-prod-${Date.now()}`,
      name: newProd.name,
      category: newProd.category,
      price: Number(newProd.price),
      originalPrice: Number(newProd.originalPrice) || undefined,
      rating: 5.0,
      reviewsCount: 1,
      image: newProd.image,
      description: newProd.description,
      ingredients: newProd.ingredients.split(",").map((s) => s.trim()),
      benefits: newProd.benefits.split(",").map((s) => s.trim()),
      options: newProd.options.split(",").map((s) => s.trim()),
      badge: newProd.badge || undefined,
      isBestseller: newProd.isBestseller,
    };

    addProduct(createdProd);
    showToast(`Added product "${newProd.name}" to store catalog!`);
    setIsConfigOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-10 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity"
        onClick={() => setIsConfigOpen(false)}
      />

      <div className="relative bg-[#FAF8F5] rounded-3xl max-w-2xl w-full shadow-2xl border border-[#F3EFEA] overflow-hidden z-10 p-6 sm:p-8 space-y-6 my-auto animate-fadeIn">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#F3EFEA] pb-4">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-[#C5A059]" />
            <div>
              <h3 className="font-serif font-bold text-lg text-[#1B3B2B]">
                Store Admin & WhatsApp Setup
              </h3>
              <p className="text-[11px] text-[#6B8E7B]">
                Customize your WhatsApp receiving number, brand identity, and products.
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsConfigOpen(false)}
            className="p-1 rounded-full text-gray-400 hover:text-[#1B3B2B] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex border-b border-[#F3EFEA] text-xs font-bold uppercase tracking-wider">
          <button
            onClick={() => setActiveTab("general")}
            className={`pb-2.5 px-4 cursor-pointer border-b-2 transition-colors ${
              activeTab === "general"
                ? "border-[#1B3B2B] text-[#1B3B2B]"
                : "border-transparent text-gray-400 hover:text-gray-600"
            }`}
          >
            Store Info & WhatsApp
          </button>
          <button
            onClick={() => setActiveTab("add_product")}
            className={`pb-2.5 px-4 cursor-pointer border-b-2 transition-colors ${
              activeTab === "add_product"
                ? "border-[#1B3B2B] text-[#1B3B2B]"
                : "border-transparent text-gray-400 hover:text-gray-600"
            }`}
          >
            + Add New Product
          </button>
        </div>

        {activeTab === "general" ? (
          <form onSubmit={handleSaveConfig} className="space-y-4">
            
            {/* WhatsApp Number Configuration */}
            <div className="bg-[#FAF6F0] p-4 rounded-2xl border border-[#C5A059]/40 space-y-2">
              <label className="text-xs font-bold uppercase text-[#1B3B2B] flex items-center gap-1.5">
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp Order Phone Number (With Country Code, No Spaces) *</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 919876543210"
                value={form.whatsappNumber}
                onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                className="w-full bg-white border border-[#E0D8CE] rounded-xl px-3.5 py-2.5 text-xs font-mono text-[#1F2421] focus:outline-none focus:border-[#1B3B2B]"
              />
              <p className="text-[10px] text-[#1F2421]/60">
                All customer orders, custom hamper inquiries, and general messages will open directly in WhatsApp targeting this phone number.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold uppercase text-[#1B3B2B] block mb-1">
                  Brand Name
                </label>
                <input
                  type="text"
                  value={form.brandName}
                  onChange={(e) => setForm({ ...form, brandName: e.target.value })}
                  className="w-full bg-white border border-[#E0D8CE] rounded-xl px-3.5 py-2 text-xs text-[#1F2421] focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-[#1B3B2B] block mb-1">
                  Tagline
                </label>
                <input
                  type="text"
                  value={form.tagline}
                  onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                  className="w-full bg-white border border-[#E0D8CE] rounded-xl px-3.5 py-2 text-xs text-[#1F2421] focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold uppercase text-[#1B3B2B] block mb-1 flex items-center gap-1">
                  <Instagram className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Instagram Handle</span>
                </label>
                <input
                  type="text"
                  value={form.instagramHandle}
                  onChange={(e) => setForm({ ...form, instagramHandle: e.target.value })}
                  className="w-full bg-white border border-[#E0D8CE] rounded-xl px-3.5 py-2 text-xs text-[#1F2421] focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-[#1B3B2B] block mb-1 flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Support Email</span>
                </label>
                <input
                  type="email"
                  value={form.businessEmail}
                  onChange={(e) => setForm({ ...form, businessEmail: e.target.value })}
                  className="w-full bg-white border border-[#E0D8CE] rounded-xl px-3.5 py-2 text-xs text-[#1F2421] focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-[#1B3B2B] block mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Boutique Location</span>
              </label>
              <input
                type="text"
                value={form.businessLocation}
                onChange={(e) => setForm({ ...form, businessLocation: e.target.value })}
                className="w-full bg-white border border-[#E0D8CE] rounded-xl px-3.5 py-2 text-xs text-[#1F2421] focus:outline-none focus:border-[#1B3B2B]"
              />
            </div>

            <div className="pt-3 flex items-center justify-between border-t border-[#F3EFEA]">
              <button
                type="button"
                onClick={() => {
                  if (window.confirm("Reset all store data and settings to original defaults?")) {
                    resetToDefault();
                    setIsConfigOpen(false);
                  }
                }}
                className="text-xs text-red-600 font-bold hover:underline flex items-center gap-1"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset Store Defaults</span>
              </button>

              <button
                type="submit"
                className="bg-[#1B3B2B] hover:bg-[#12281D] text-[#FAF8F5] px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow"
              >
                <Save className="w-4 h-4 text-[#C5A059]" />
                <span>Save Config</span>
              </button>
            </div>

          </form>
        ) : (
          <form onSubmit={handleAddProductSubmit} className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold uppercase text-[#1B3B2B] block mb-1">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Saffron Soap"
                  value={newProd.name}
                  onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                  className="w-full bg-white border border-[#E0D8CE] rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-[#1B3B2B] block mb-1">
                  Category *
                </label>
                <select
                  value={newProd.category}
                  onChange={(e) => setNewProd({ ...newProd, category: e.target.value })}
                  className="w-full bg-white border border-[#E0D8CE] rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-[#1B3B2B]"
                >
                  <option value="soaps">Soaps</option>
                  <option value="skincare">Skincare & Oils</option>
                  <option value="tan-care">Tan Care & Scrubs</option>
                  <option value="pigmentation-care">Pigmentation Care</option>
                  <option value="hampers">Gift Hampers</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold uppercase text-[#1B3B2B] block mb-1">
                  Price (₹) *
                </label>
                <input
                  type="number"
                  required
                  value={newProd.price}
                  onChange={(e) => setNewProd({ ...newProd, price: Number(e.target.value) })}
                  className="w-full bg-white border border-[#E0D8CE] rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-[#1B3B2B] block mb-1">
                  Original MRP (₹)
                </label>
                <input
                  type="number"
                  value={newProd.originalPrice}
                  onChange={(e) => setNewProd({ ...newProd, originalPrice: Number(e.target.value) })}
                  className="w-full bg-white border border-[#E0D8CE] rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase text-[#1B3B2B] block mb-1">
                Image URL
              </label>
              <input
                type="url"
                value={newProd.image}
                onChange={(e) => setNewProd({ ...newProd, image: e.target.value })}
                className="w-full bg-white border border-[#E0D8CE] rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-[#1B3B2B]"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase text-[#1B3B2B] block mb-1">
                Description
              </label>
              <textarea
                rows={2}
                placeholder="Product description and usage instructions..."
                value={newProd.description}
                onChange={(e) => setNewProd({ ...newProd, description: e.target.value })}
                className="w-full bg-white border border-[#E0D8CE] rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-[#1B3B2B]"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase text-[#1B3B2B] block mb-1">
                Ingredients (comma separated)
              </label>
              <input
                type="text"
                value={newProd.ingredients}
                onChange={(e) => setNewProd({ ...newProd, ingredients: e.target.value })}
                className="w-full bg-white border border-[#E0D8CE] rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-[#1B3B2B]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#1B3B2B] hover:bg-[#12281D] text-[#FAF8F5] py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow mt-4"
            >
              <Plus className="w-4 h-4 text-[#C5A059]" />
              <span>Add Product to Catalog</span>
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
