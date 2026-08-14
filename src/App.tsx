import React from "react";
import { StoreProvider, useStore } from "./context/StoreContext";
import { AnnouncementBar } from "./components/AnnouncementBar";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { TrustBar } from "./components/TrustBar";
import { CategorySection } from "./components/CategorySection";
import { FeaturedProducts } from "./components/FeaturedProducts";
import { GiftHamperExperience } from "./components/GiftHamperExperience";
import { CustomHamperBuilder } from "./components/CustomHamperBuilder";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { InstagramSection } from "./components/InstagramSection";
import { FaqSection } from "./components/FaqSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { CartDrawer } from "./components/CartDrawer";
import { QuickViewModal } from "./components/QuickViewModal";
import { SearchModal } from "./components/SearchModal";
import { StoreOwnerConfigModal } from "./components/StoreOwnerConfigModal";
import { WhatsAppFloat } from "./components/WhatsAppFloat";
import { ShopPage } from "./components/ShopPage";
import { HamperSectionPage } from "./components/HamperSectionPage";
import { OurStoryPage } from "./components/OurStoryPage";
import { MobileBottomNav } from "./components/MobileBottomNav";

const MainContent: React.FC = () => {
  const { activeTab } = useStore();

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F2421] font-sans flex flex-col selection:bg-[#C5A059] selection:text-[#1B3B2B]">
      {/* Top Bars */}
      <AnnouncementBar />
      <Navbar />

      {/* View Page Routing with mobile bottom nav padding */}
      <main className="flex-1 pb-20 md:pb-0">
        {activeTab === "home" && (
          <>
            <Hero />
            <TrustBar />
            <CategorySection />
            <FeaturedProducts />
            <GiftHamperExperience />
            <WhyChooseUs />
            <TestimonialsSection />
            <InstagramSection />
            <FaqSection />
            <ContactSection />
          </>
        )}

        {activeTab === "shop" && <ShopPage />}

        {(activeTab === "hampers" || activeTab === "custom-builder") && (
          <HamperSectionPage />
        )}

        {activeTab === "story" && <OurStoryPage />}

        {activeTab === "contact" && (
          <div className="py-8">
            <ContactSection />
          </div>
        )}

        {activeTab === "faq" && (
          <div className="py-8">
            <FaqSection />
          </div>
        )}
      </main>

      {/* Persistent Footer */}
      <Footer />

      {/* Global Overlays & Modals */}
      <CartDrawer />
      <QuickViewModal />
      <SearchModal />
      <StoreOwnerConfigModal />

      {/* Floating WhatsApp Action Button */}
      <WhatsAppFloat />

      {/* Mobile Bottom Navigation Bar */}
      <MobileBottomNav />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <MainContent />
    </StoreProvider>
  );
}
