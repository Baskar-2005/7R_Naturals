import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Product, Category, CartItem, WishlistItem, CustomHamperConfig, SiteConfig } from "../types";
import { initialProducts, initialCategories } from "../data/initialData";
import { defaultSiteConfig, generateWhatsAppLink } from "../config/siteConfig";

interface StoreContextType {
  products: Product[];
  categories: Category[];
  cart: CartItem[];
  wishlist: WishlistItem[];
  siteConfig: SiteConfig;
  quickViewProduct: Product | null;
  selectedProductDetail: Product | null;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isFilterSheetOpen: boolean;
  isStoreOwnerModalOpen: boolean;
  isConfigOpen: boolean;
  activeTab: string; // 'home' | 'shop' | 'hampers' | 'story' | 'why-7r' | 'contact' | 'faq' | 'custom-builder'
  selectedCategory: string | null;
  toastMessage: string | null;
  
  // Custom Hamper Config
  hamperConfig: CustomHamperConfig;

  // Actions
  setActiveTab: (tab: string) => void;
  setSelectedCategory: (catSlug: string | null) => void;
  setQuickViewProduct: (product: Product | null) => void;
  setSelectedProductDetail: (product: Product | null) => void;
  setIsCartOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  setIsFilterSheetOpen: (open: boolean) => void;
  setIsStoreOwnerModalOpen: (open: boolean) => void;
  setIsConfigOpen: (open: boolean) => void;
  
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;

  updateHamperConfig: (config: Partial<CustomHamperConfig>) => void;
  addHamperProduct: (product: Product) => void;
  removeHamperProduct: (productId: string) => void;
  resetHamperConfig: () => void;

  updateSiteConfig: (newConfig: Partial<SiteConfig>) => void;
  updateProductPrice: (productId: string, newPrice: number) => void;
  addProduct: (product: Product) => void;
  resetToDefault: () => void;
  
  showToast: (msg: string) => void;
  openWhatsAppOrder: (type: "product_order" | "product_inquiry" | "cart_checkout" | "custom_hamper" | "general_contact", payload?: any) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const LOCAL_STORAGE_CART_KEY = "7r_naturals_cart_v1";
const LOCAL_STORAGE_WISHLIST_KEY = "7r_naturals_wishlist_v1";
const LOCAL_STORAGE_CONFIG_KEY = "7r_naturals_site_config_v1";

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [categories] = useState<Category[]>(initialCategories);
  const [siteConfig, setSiteConfigState] = useState<SiteConfig>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_CONFIG_KEY);
      return saved ? JSON.parse(saved) : defaultSiteConfig;
    } catch {
      return defaultSiteConfig;
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_WISHLIST_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedProductDetail, setSelectedProductDetail] = useState<Product | null>(null);

  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState<boolean>(false);
  const [isStoreOwnerModalOpen, setIsStoreOwnerModalOpen] = useState<boolean>(false);

  const [activeTab, setActiveTab] = useState<string>("home");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [hamperConfig, setHamperConfig] = useState<CustomHamperConfig>({
    budget: 1500,
    occasion: "Birthday Special",
    selectedProducts: [initialProducts[0], initialProducts[1]],
    recipientName: "",
    giftNote: "Wishing you pure joy and handmade moments!",
    boxStyle: "Classic Botanical Box with Velvet Ribbon",
  });

  // LocalStorage Persistence
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_CART_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_WISHLIST_KEY, JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_CONFIG_KEY, JSON.stringify(siteConfig));
    } catch (e) {
      console.error(e);
    }
  }, [siteConfig]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  // Cart Handlers
  const addToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    showToast(`Added "${product.name}" to cart`);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    showToast("Item removed from cart");
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist Handlers
  const toggleWishlist = (product: Product) => {
    const exists = wishlist.some((item) => item.product.id === product.id);
    if (exists) {
      setWishlist((prev) => prev.filter((item) => item.product.id !== product.id));
      showToast("Removed from Wishlist");
    } else {
      setWishlist((prev) => [...prev, { product, addedAt: new Date().toISOString() }]);
      showToast("Added to Wishlist");
    }
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((item) => item.product.id === productId);
  };

  // Custom Hamper Handlers
  const updateHamperConfig = (config: Partial<CustomHamperConfig>) => {
    setHamperConfig((prev) => ({ ...prev, ...config }));
  };

  const addHamperProduct = (product: Product) => {
    if (hamperConfig.selectedProducts.some((p) => p.id === product.id)) {
      showToast("Product is already in your hamper");
      return;
    }
    setHamperConfig((prev) => ({
      ...prev,
      selectedProducts: [...prev.selectedProducts, product],
    }));
    showToast(`Added ${product.name} to Custom Hamper`);
  };

  const removeHamperProduct = (productId: string) => {
    setHamperConfig((prev) => ({
      ...prev,
      selectedProducts: prev.selectedProducts.filter((p) => p.id !== productId),
    }));
  };

  const resetHamperConfig = () => {
    setHamperConfig({
      budget: 1500,
      occasion: "Birthday Special",
      selectedProducts: [initialProducts[0]],
      recipientName: "",
      giftNote: "Wishing you pure joy and handmade moments!",
      boxStyle: "Classic Botanical Box with Velvet Ribbon",
    });
  };

  // Config Update
  const updateSiteConfig = (newConfig: Partial<SiteConfig>) => {
    setSiteConfigState((prev) => ({ ...prev, ...newConfig }));
    showToast("Updated Brand & WhatsApp settings");
  };

  const updateProductPrice = (productId: string, newPrice: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, price: newPrice } : p))
    );
    showToast("Product price updated");
  };

  const addProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
    showToast(`Added new product "${newProduct.name}"`);
  };

  const resetToDefault = () => {
    setSiteConfigState(defaultSiteConfig);
    setProducts(initialProducts);
    localStorage.removeItem(LOCAL_STORAGE_CONFIG_KEY);
    showToast("Store settings reset to default");
  };

  // WhatsApp helper trigger
  const openWhatsAppOrder = (
    type: "product_order" | "product_inquiry" | "cart_checkout" | "custom_hamper" | "general_contact",
    payload?: any
  ) => {
    const url = generateWhatsAppLink(siteConfig, type, payload);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        cart,
        wishlist,
        siteConfig,
        quickViewProduct,
        selectedProductDetail,
        isCartOpen,
        isSearchOpen,
        isFilterSheetOpen,
        isStoreOwnerModalOpen,
        isConfigOpen: isStoreOwnerModalOpen,
        activeTab,
        selectedCategory,
        toastMessage,
        hamperConfig,

        setActiveTab,
        setSelectedCategory,
        setQuickViewProduct,
        setSelectedProductDetail,
        setIsCartOpen,
        setIsSearchOpen,
        setIsFilterSheetOpen,
        setIsStoreOwnerModalOpen,
        setIsConfigOpen: setIsStoreOwnerModalOpen,

        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,

        toggleWishlist,
        isInWishlist,

        updateHamperConfig,
        addHamperProduct,
        removeHamperProduct,
        resetHamperConfig,

        updateSiteConfig,
        updateProductPrice,
        addProduct,
        resetToDefault,

        showToast,
        openWhatsAppOrder,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
};
