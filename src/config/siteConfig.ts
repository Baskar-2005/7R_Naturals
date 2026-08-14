import { SiteConfig, Product, CartItem, CustomHamperConfig } from "../types";

// Centralized Brand & Contact Configuration
// The store owner can edit these in real-time or via the store configuration
export const defaultSiteConfig: SiteConfig = {
  brandName: "7R Naturals",
  tagline: "Handmade Skincare & Customized Gifts",
  slogan: "Natural care, thoughtfully handmade, beautifully gifted.",
  whatsappNumber: "919876543210", // Central WhatsApp number placeholder - editable via config panel
  displayWhatsappNumber: "+91 98765 43210",
  instagramHandle: "@7r_naturals",
  instagramUrl: "https://instagram.com/7r_naturals",
  businessEmail: "hello@7rnaturals.com",
  businessLocation: "Boutique Studio, Pan-India Shipping",
  shippingPolicy: "Pan-India Shipping Available (3-5 Business Days)",
  deliveryTimeText: "Handmade fresh on order. Dispatched within 24-48 hours.",
};

/**
 * Generate properly formatted WhatsApp click-to-chat links for various actions
 */
export function generateWhatsAppLink(
  config: SiteConfig,
  type: "product_order" | "product_inquiry" | "cart_checkout" | "custom_hamper" | "general_contact",
  payload?: {
    product?: Product;
    quantity?: number;
    cartItems?: CartItem[];
    cartTotal?: number;
    hamperConfig?: CustomHamperConfig;
    customMessage?: string;
  }
): string {
  const cleanPhone = config.whatsappNumber.replace(/[^0-9]/g, "");
  let messageText = "";

  switch (type) {
    case "product_order":
      if (payload?.product) {
        const qty = payload.quantity || 1;
        const total = payload.product.price * qty;
        messageText = `Hi ${config.brandName}! 👋\n\nI would like to order this handmade product:\n\n🌿 *${payload.product.name}*\n▫️ Category: ${payload.product.category}\n▫️ Quantity: ${qty}\n▫️ Total Price: ₹${total}\n\nPlease confirm availability and payment details. Thank you!`;
      }
      break;

    case "product_inquiry":
      if (payload?.product) {
        messageText = `Hi ${config.brandName}! 👋\n\nI have a question regarding *${payload.product.name}* (₹${payload.product.price}).\n\nCould you please help me with ingredients and skin suitability details?`;
      }
      break;

    case "cart_checkout":
      if (payload?.cartItems && payload.cartItems.length > 0) {
        const itemsList = payload.cartItems
          .map(
            (item, index) =>
              `${index + 1}. *${item.product.name}* (x${item.quantity}) - ₹${
                item.product.price * item.quantity
              }`
          )
          .join("\n");

        messageText = `Hi ${
          config.brandName
        }! 👋\n\nI would like to place an order for the following items:\n\n${itemsList}\n\n🏷️ *Order Total:* ₹${
          payload.cartTotal || 0
        }\n🚚 *Shipping:* Pan India\n\nPlease guide me with payment options and delivery confirmation!`;
      }
      break;

    case "custom_hamper":
      if (payload?.hamperConfig) {
        const { budget, occasion, selectedProducts, recipientName, giftNote, boxStyle } =
          payload.hamperConfig;

        const productNames =
          selectedProducts && selectedProducts.length > 0
            ? selectedProducts.map((p) => `• ${p.name}`).join("\n")
            : "• Handpicked surprise mix of handmade skincare & soaps";

        messageText = `Hi ${config.brandName}! 👋\n\nI'd like to create a customized gift hamper! 🎁\n\n▫️ *Budget:* ₹${budget}\n▫️ *Occasion:* ${occasion}\n▫️ *Hamper Style:* ${boxStyle}\n▫️ *Recipient:* ${recipientName || "Friend/Loved One"}\n\n*Preferred Products:* \n${productNames}\n\n*Gift Note/Card Message:* "${giftNote || "With love and best wishes!"}"\n\nPlease let me know how we can customize this further!`;
      } else {
        messageText = `Hi ${config.brandName}! 👋\n\nI'd like to create a customized gift hamper. My budget is ₹1,500 and the occasion is a Special Celebration. Please guide me with options!`;
      }
      break;

    case "general_contact":
    default:
      messageText = payload?.customMessage
        ? `Hi ${config.brandName}! 👋\n\n${payload.customMessage}`
        : `Hi ${config.brandName}! 👋\n\nI visited your website and would like to learn more about your handmade skincare products and custom gift hampers.`;
      break;
  }

  const encodedMessage = encodeURIComponent(messageText);
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}
