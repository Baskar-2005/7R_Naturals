import { Product, Category, Review, FAQ } from "../types";

// Import generated image assets
const heroSkincareImg = "https://images.unsplash.com/photo-1607006344380-b6775a0824a7?auto=format&fit=crop&q=80&w=800";
const giftHamperImg = "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=800";
const botanicalSoapsImg = "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=800";

export const initialCategories: Category[] = [
  {
    id: "cat-all",
    name: "All Products",
    slug: "all",
    description: "Explore our complete artisanal range of handmade botanical soaps, face oils, tan scrubs, and gift hampers.",
    image: heroSkincareImg,
    badge: "Full Catalog",
    productCount: 20,
  },
  {
    id: "cat-1",
    name: "Skincare",
    slug: "skincare",
    description: "Nourishing botanical face oils, whipped body creams, and rose hydro-mists.",
    image: heroSkincareImg,
    badge: "Most Loved",
    productCount: 8,
  },
  {
    id: "cat-2",
    name: "Handmade Soaps",
    slug: "soaps",
    description: "Cold-processed artisanal soap bars enriched with raw herbs, goat milk, and plant oils.",
    image: botanicalSoapsImg,
    badge: "100% Natural",
    productCount: 12,
  },
  {
    id: "cat-3",
    name: "Tan Care",
    slug: "tan-care",
    description: "Gentle natural ubtan scrubs & saffron packs to revive dull skin and sun exposure.",
    image: "https://images.unsplash.com/photo-1608248597261-f4f667107c11?q=80&w=800&auto=format&fit=crop",
    badge: "Sun Care",
    productCount: 5,
  },
  {
    id: "cat-4",
    name: "Pigmentation Care",
    slug: "pigmentation-care",
    description: "Ayurvedic-inspired kumkumadi & wild turmeric formulations for even skin tone glow.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop",
    badge: "Targeted Care",
    productCount: 6,
  },
  {
    id: "cat-5",
    name: "Gift Hampers",
    slug: "gift-hampers",
    description: "Artisanal gift boxes with handcrafted soaps, oils, and velvet ribbon finish.",
    image: giftHamperImg,
    badge: "Bestselling Gifts",
    productCount: 7,
  },
  {
    id: "cat-6",
    name: "Customized Gifts",
    slug: "customized-gifts",
    description: "Bespoke gift boxes for weddings, birthdays, festive favors, and personal notes.",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800&auto=format&fit=crop",
    badge: "Make Your Own",
    productCount: 10,
  },
];

export const initialProducts: Product[] = [
  {
    id: "prod-1",
    name: "Kashmiri Saffron & Goat Milk Soap Bar",
    slug: "kashmiri-saffron-goat-milk-soap",
    subtitle: "Nourishing Artisan Soap for Soft Radiance",
    description: "Handcrafted using the ancient cold-process technique, this gentle bar infuses pure Kashmiri saffron threads with raw goat milk and cold-pressed coconut oil. Softly lathers to leave skin feeling deeply moisturized and supple without drying.",
    shortDescription: "Cold-processed goat milk soap bar infused with pure Kashmiri saffron threads & raw plant oils.",
    price: 299,
    comparePrice: 380,
    category: "Soaps",
    categorySlug: "soaps",
    images: [
      botanicalSoapsImg,
      "https://images.unsplash.com/photo-1607006482140-5e2a2a0a256f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=80&w=800&auto=format&fit=crop"
    ],
    ingredients: [
      "Pure Kashmiri Saffron (Crocus sativus)",
      "Raw Fresh Goat Milk",
      "Cold-Pressed Virgin Coconut Oil",
      "Extra Virgin Olive Oil",
      "Sweet Almond Oil",
      "Organic Raw Honey"
    ],
    benefits: [
      "Gently cleanses without stripping natural oils",
      "Saffron helps restore natural skin warmth and radiance",
      "Goat milk contains gentle lactic acid for soft skin texture",
      "100% free from sulfates, parabens, and synthetic fragrance"
    ],
    howToUse: "Wet skin with lukewarm water. Gently lather soap bar in hands or directly on body. Massage softly in circular motions and rinse thoroughly. Store bar on a dry soap dish after use.",
    netWeight: "125g bar",
    stock: 25,
    rating: 4.9,
    reviewCount: 42,
    featured: true,
    isBestSeller: true,
    tags: ["Soap", "Saffron", "Goat Milk", "Radiance", "Handmade"]
  },
  {
    id: "prod-2",
    name: "Kumkumadi Glow & Nourish Face Oil",
    slug: "kumkumadi-glow-nourish-face-oil",
    subtitle: "Botanical Elixir of 16 Precious Herbs",
    description: "A lightweight, luxurious night oil formulated with authentic Ayurvedic herbs including Kashmiri Saffron, Sandalwood, Indian Madder, and Lotus extracts cooked gently in cold-pressed sesame oil. Designed to deeply condition overnight for a supple, dewy morning skin texture.",
    shortDescription: "Luxurious overnight botanical nectar made with saffron, sandalwood & cold-pressed botanical oils.",
    price: 799,
    comparePrice: 950,
    category: "Skincare",
    categorySlug: "skincare",
    images: [
      heroSkincareImg,
      "https://images.unsplash.com/photo-1608248597261-f4f667107c11?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop"
    ],
    ingredients: [
      "Kashmiri Saffron (Kumkuma)",
      "Red Sandalwood (Rakta Chandan)",
      "Indian Madder (Manjistha)",
      "Cold-Pressed Sesame Seed Oil",
      "Lotus Flower Extract",
      "Rose Essential Nectar"
    ],
    benefits: [
      "Provides deep lipid nourishment to dry & tired skin",
      "Improves skin elasticity and velvety touch overnight",
      "Enhances natural skin tone evenness with continuous use",
      "Non-greasy absorption suitable for night regimen"
    ],
    howToUse: "Take 3-4 drops on clean palms. Gently press onto freshly cleansed face and neck in upward circular strokes. Use nightly as the final step of your skin routine.",
    netWeight: "30ml Dropper Bottle",
    stock: 18,
    rating: 5.0,
    reviewCount: 38,
    featured: true,
    isBestSeller: true,
    tags: ["Face Oil", "Kumkumadi", "Pigmentation Care", "Glow", "Night Care"]
  },
  {
    id: "prod-3",
    name: "Wild Turmeric & Ubtan Tan Care Polish",
    slug: "wild-turmeric-ubtan-tan-care-polish",
    subtitle: "Traditional Body & Face Exfoliating Scrub",
    description: "Inspired by timeless Indian bridal preparation rituals, this natural exfoliating ubtan combines sun-dried wild Kasturi turmeric, chickpea flour, ground almond meal, and dried rose petals. Gently buff away dead skin cells and surface sun dullness.",
    shortDescription: "Sun-dried wild turmeric, almond powder & chickpea flour polish to remove sun dullness.",
    price: 449,
    comparePrice: 550,
    category: "Tan Care",
    categorySlug: "tan-care",
    images: [
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608248597261-f4f667107c11?q=80&w=800&auto=format&fit=crop"
    ],
    ingredients: [
      "Kasturi Manjal (Wild Non-Staining Turmeric)",
      "Gram Flour (Besan)",
      "Finely Ground Almond Powder",
      "Dried Damask Rose Petals",
      "Sandalwood Powder (Chandan)",
      "Cold-Pressed Jojoba Oil Drops"
    ],
    benefits: [
      "Sloughs away surface dead skin and environmental buildup",
      "Gentle non-staining wild turmeric restores vibrant feel",
      "Softens rough knees, elbows, and sun-exposed arms",
      "Multi-use: works as scrub or soothing paste mask"
    ],
    howToUse: "Mix 1-2 scoops with rosewater, raw milk, or curd to form a smooth paste. Apply over face or body. Allow to dry for 7-10 minutes, then scrub gently in circular motions while rinsing with water.",
    netWeight: "150g Glass Jar",
    stock: 30,
    rating: 4.8,
    reviewCount: 29,
    featured: true,
    isBestSeller: false,
    tags: ["Tan Care", "Ubtan", "Scrub", "Turmeric", "Exfoliator"]
  },
  {
    id: "prod-4",
    name: "Sandalwood & Manjistha Radiance Clay Mask",
    slug: "sandalwood-manjistha-radiance-clay-mask",
    subtitle: "Purifying & Tone Correcting Clay Therapy",
    description: "A soothing Ayurvedic clay blend featuring pure Mysore Sandalwood powder, Manjistha root extract, and Multani Mitti (Fuller's Earth). Helps clear skin surface impurities and reduces excess sebum while nurturing uneven skin tones.",
    shortDescription: "Mysore Sandalwood & Manjistha clay pack designed to clarify impurities & balance uneven tone.",
    price: 499,
    comparePrice: 600,
    category: "Pigmentation Care",
    categorySlug: "pigmentation-care",
    images: [
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=800&auto=format&fit=crop",
      heroSkincareImg
    ],
    ingredients: [
      "Mysore Sandalwood Powder",
      "Manjistha (Rubia cordifolia) Root Extract",
      "Refined Multani Mitti Clay",
      "Aloe Vera Juice Concentrate",
      "Vetiver Water (Khus)"
    ],
    benefits: [
      "Deeply cleanses clogged pores and absorbs excess shine",
      "Cools irritated skin from sun heat and environmental stress",
      "Sandalwood fragrance provides a calming ritual experience",
      "Maintains soft skin texture without harsh tightness"
    ],
    howToUse: "Apply an even layer over face, avoiding eye area. Leave on for 10-12 minutes until partially dry. Moisten skin and rinse gently with tepid water. Follow with Rosewater mist.",
    netWeight: "100g Eco Jar",
    stock: 20,
    rating: 4.9,
    reviewCount: 34,
    featured: true,
    tags: ["Pigmentation Care", "Clay Mask", "Sandalwood", "Manjistha"]
  },
  {
    id: "prod-5",
    name: "Artisanal Velvet Botanical Gift Hamper Box",
    slug: "artisanal-velvet-botanical-gift-hamper",
    subtitle: "Complete Custom Handmade Skincare Gift Set",
    description: "Curated with elegance for loved ones, this boutique hamper box comes packaged in a rigid cream keepsake box with a dark green velvet ribbon finish. Includes 2 Handmade Soaps, 1 Kumkumadi Face Oil, 1 Rose HydroMist, and a handwritten personalized gift message card.",
    shortDescription: "Preassembled luxury hamper with handmade soaps, face oil & rose mist in velvet ribbon box.",
    price: 1499,
    comparePrice: 1850,
    category: "Gift Hampers",
    categorySlug: "gift-hampers",
    images: [
      giftHamperImg,
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800&auto=format&fit=crop"
    ],
    ingredients: [
      "1x Saffron Goat Milk Soap Bar (125g)",
      "1x Lavender & Honey Soap Bar (125g)",
      "1x Kumkumadi Face Oil (30ml)",
      "1x Pure Steam-Distilled Rose HydroMist (100ml)",
      "Complimentary Custom Note & Dried Floral Decor"
    ],
    benefits: [
      "Ready-to-gift luxury packaging for birthdays, anniversaries & brides",
      "Customizable card message written by hand",
      "Pan-India safe delivery with extra cushioning",
      "Huge value bundle compared to individual items"
    ],
    howToUse: "Select your custom gift card note at checkout or send your message via WhatsApp after placing order.",
    netWeight: "Complete Gift Set (~800g)",
    stock: 15,
    rating: 5.0,
    reviewCount: 56,
    featured: true,
    isBestSeller: true,
    tags: ["Gift Hamper", "Custom Gift", "Wedding", "Festive", "Bestseller"]
  },
  {
    id: "prod-6",
    name: "Steam-Distilled Kannauj Rose HydroMist",
    slug: "steam-distilled-kannauj-rose-hydromist",
    subtitle: "100% Pure Floral Water Toner & Setting Mist",
    description: "Distilled directly from handpicked Damask roses grown in Kannauj using traditional copper vessels. This pure rosewater balances skin pH, hydrates on the go, and calms redness naturally.",
    shortDescription: "100% steam-distilled Damask rose water spray for instant hydration & natural cooling.",
    price: 349,
    comparePrice: 420,
    category: "Skincare",
    categorySlug: "skincare",
    images: [
      "https://images.unsplash.com/photo-1608248597261-f4f667107c11?q=80&w=800&auto=format&fit=crop",
      heroSkincareImg
    ],
    ingredients: [
      "100% Steam-Distilled Damask Rose (Rosa damascena) Flower Water"
    ],
    benefits: [
      "Instant refreshing spray for face & eyes during hot days",
      "Acts as a natural toner before serums and oils",
      "Zero alcohol, artificial fragrance, or chemical preservatives"
    ],
    howToUse: "Mist directly onto clean face whenever skin feels dry, warm, or tired. Can also be used to mix dry mask powders.",
    netWeight: "100ml Spray Bottle",
    stock: 40,
    rating: 4.8,
    reviewCount: 31,
    featured: false,
    tags: ["Rosewater", "Mist", "Toner", "Skincare", "Hydration"]
  },
  {
    id: "prod-7",
    name: "Neem, Tulsi & Raw Honey Purifying Soap",
    slug: "neem-tulsi-raw-honey-purifying-soap",
    subtitle: "Clarifying Herbal Bar for Sensitive Skin",
    description: "Formulated with fresh crushed organic Neem leaves, Holy Basil (Tulsi), and raw forest honey. Provides a deeply refreshing bath experience while clarifying skin oils.",
    shortDescription: "Crushed Neem leaf & Tulsi cold-processed soap bar enriched with raw forest honey.",
    price: 249,
    comparePrice: 320,
    category: "Soaps",
    categorySlug: "soaps",
    images: [
      botanicalSoapsImg,
      "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=80&w=800&auto=format&fit=crop"
    ],
    ingredients: [
      "Fresh Crushed Neem Leaves (Azadirachta indica)",
      "Tulsi (Holy Basil) Essential Oil",
      "Raw Unfiltered Forest Honey",
      "Saponified Coconut & Sesame Oils"
    ],
    benefits: [
      "Clarifies skin impurities naturally",
      "Honey keeps skin moist and barrier healthy",
      "Aromatic earthy herbal bath scent"
    ],
    howToUse: "Lather with water over body or face. Rinse thoroughly.",
    netWeight: "125g bar",
    stock: 35,
    rating: 4.7,
    reviewCount: 22,
    featured: false,
    tags: ["Neem", "Tulsi", "Soap", "Clarifying"]
  },
  {
    id: "prod-8",
    name: "Whipped Shea & Cocoa Butter Body Cream",
    slug: "whipped-shea-cocoa-butter-body-cream",
    subtitle: "Ultra-Rich Velvet Moisture Treatment",
    description: "Deeply moisturizing whipped body butter made from raw African Shea butter, Unrefined Cocoa butter, and Sweet Almond Oil. Melts smoothly into dry skin for long-lasting silky softness.",
    shortDescription: "Decadent whipped raw shea & cocoa butter treatment for silky smooth skin hydration.",
    price: 599,
    comparePrice: 720,
    category: "Skincare",
    categorySlug: "skincare",
    images: [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop",
      heroSkincareImg
    ],
    ingredients: [
      "Raw Unrefined Shea Butter",
      "Cocoa Seed Butter",
      "Sweet Almond Oil",
      "Pure Vanilla Pod Nectar",
      "Vitamin E Tocopherol"
    ],
    benefits: [
      "Intense 24-hour hydration for dry elbows, knees, and heels",
      "Delightful subtle natural vanilla cocoa fragrance",
      "Absorbs smoothly without heavy greasy residue"
    ],
    howToUse: "Scoop a small amount and warm between palms. Massage thoroughly over damp skin after bath.",
    netWeight: "120g Tub",
    stock: 22,
    rating: 4.9,
    reviewCount: 27,
    featured: false,
    tags: ["Body Butter", "Shea", "Skincare", "Hydration"]
  }
];

export const initialReviews: Review[] = [
  {
    id: "rev-1",
    author: "Ananya Sharma",
    location: "Mumbai",
    rating: 5,
    date: "August 2026",
    title: "The Saffron Goat Milk Soap is pure magic!",
    comment: "I received the 7R Naturals hamper as a birthday gift from my sister. The Saffron soap bar smells divine and doesn't dry out my skin like commercial soaps. You can really feel the handmade care in every product!",
    verifiedPurchase: true,
    productSlug: "kashmiri-saffron-goat-milk-soap",
    productName: "Kashmiri Saffron & Goat Milk Soap Bar"
  },
  {
    id: "rev-2",
    author: "Priya Venkatesh",
    location: "Bengaluru",
    rating: 5,
    date: "July 2026",
    title: "Best Customized Gift Hamper for my Bridesmaids",
    comment: "Ordered 8 customized gift hampers via WhatsApp. The team personalized every gift card and used gorgeous dark green ribbons. My friends were so impressed with the quality and natural feel!",
    verifiedPurchase: true,
    productSlug: "artisanal-velvet-botanical-gift-hamper",
    productName: "Artisanal Velvet Gift Hamper Box"
  },
  {
    id: "rev-3",
    author: "Meera Deshmukh",
    location: "Pune",
    rating: 5,
    date: "June 2026",
    title: "Kumkumadi Face Oil changed my night routine",
    comment: "I was skeptical about face oils because I have combination skin, but 3 drops of Kumkumadi oil at night gives such a soft, glowy morning texture! Fast Pan-India shipping too.",
    verifiedPurchase: true,
    productSlug: "kumkumadi-glow-nourish-face-oil",
    productName: "Kumkumadi Glow & Nourish Face Oil"
  }
];

export const initialFaqs: FAQ[] = [
  {
    id: "faq-1",
    question: "Do you ship across India?",
    answer: "Yes! We offer Pan-India shipping to all pin codes. Standard delivery takes 3 to 5 business days depending on your location.",
    category: "Shipping"
  },
  {
    id: "faq-2",
    question: "How can I place an order?",
    answer: "You can easily place your order directly through our website by adding items to your cart and clicking 'Order on WhatsApp', or by messaging our WhatsApp support team directly. We guide you through simple UPI/bank transfer payments.",
    category: "Ordering"
  },
  {
    id: "faq-3",
    question: "Can I customize a gift hamper for my budget?",
    answer: "Absolutely! Custom hampers are our specialty. You can choose your budget (e.g. ₹500, ₹1000, ₹2000, ₹3500+), select your favorite products, and include a personalized gift card message.",
    category: "Customization"
  },
  {
    id: "faq-4",
    question: "Are all products 100% handmade and safe?",
    answer: "Yes, every product from 7R Naturals is lovingly handcrafted in small artisanal batches using natural plant oils, raw botanicals, and traditional recipes without harsh sulfates or parabens.",
    category: "Products"
  },
  {
    id: "faq-5",
    question: "How long does delivery take for customized hampers?",
    answer: "Handmade hampers are prepared fresh on order. Custom hampers are dispatched within 24 to 48 hours and typically arrive within 3-5 days across India.",
    category: "Shipping"
  },
  {
    id: "faq-6",
    question: "Can I order in bulk for weddings, corporate gifts, or festive favors?",
    answer: "Yes! We cater to bulk custom gifts for weddings, baby showers, housewarmings, and corporate events. Contact us via WhatsApp for special bulk pricing.",
    category: "Customization"
  }
];

export const instagramPosts = [
  {
    id: "ig-1",
    image: botanicalSoapsImg,
    caption: "Pouring fresh batches of cold-processed goat milk & saffron soap bars in our boutique studio. 🌿 #7RNaturals #HandmadeSkincare",
    likes: "342",
  },
  {
    id: "ig-2",
    image: giftHamperImg,
    caption: "Custom bridal favors wrapped in cream linen & dark botanical green ribbon. Making gifting meaningful! 🎁 #CustomGifts",
    likes: "489",
  },
  {
    id: "ig-3",
    image: heroSkincareImg,
    caption: "The golden elixir — Kumkumadi Face Oil infused with 16 Ayurvedic herbs & Kashmiri saffron threads. ✨",
    likes: "512",
  },
  {
    id: "ig-4",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop",
    caption: "Sun-dried Kasturi Turmeric & Almond powder for our Ubtan scrub. Pure nature, zero synthetic fill.",
    likes: "298",
  },
  {
    id: "ig-5",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800&auto=format&fit=crop",
    caption: "Handwritten gift notes going out with today's Pan-India deliveries! Warmth in every package. 💌",
    likes: "410",
  },
  {
    id: "ig-6",
    image: "https://images.unsplash.com/photo-1608248597261-f4f667107c11?q=80&w=800&auto=format&fit=crop",
    caption: "Fresh Damask Rosewater steam-distilled and ready for gentle morning skincare rituals. 🌹",
    likes: "620",
  }
];
