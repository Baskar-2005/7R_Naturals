export interface Product {
  id: string;
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  shortDescription: string;
  price: number;
  comparePrice?: number;
  category: string; // e.g. "Skincare", "Soaps", "Tan Care", "Pigmentation Care", "Gift Hampers", "Customized Gifts"
  categorySlug: string;
  images: string[];
  ingredients: string[];
  benefits: string[];
  howToUse: string;
  netWeight?: string;
  stock: number;
  rating: number;
  reviewCount: number;
  featured?: boolean;
  isBestSeller?: boolean;
  isNew?: boolean;
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  badge?: string;
  productCount?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedOption?: string;
}

export interface WishlistItem {
  product: Product;
  addedAt: string;
}

export interface CustomHamperConfig {
  budget: number; // e.g. 500, 1000, 2000, 3500
  occasion: string; // e.g. "Birthday", "Anniversary", "Wedding", "Festive", "Self Care", "Family"
  selectedProducts: Product[];
  recipientName: string;
  giftNote: string;
  boxStyle: string; // e.g. "Classic Botanical Box", "Luxury Velvet Ribbon Hamper", "Eco Jute Craft Basket"
}

export interface Review {
  id: string;
  author: string;
  location?: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  productSlug?: string;
  productName?: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: "Ordering" | "Customization" | "Shipping" | "Products";
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  slogan: string;
  whatsappNumber: string; // E.g. "919876543210" - digits only with country code
  displayWhatsappNumber: string; // E.g. "+91 98765 43210"
  instagramHandle: string;
  instagramUrl: string;
  businessEmail: string;
  businessLocation: string;
  shippingPolicy: string;
  deliveryTimeText: string;
}
