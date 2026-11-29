const products = [
  {
    _id: "1",
    name: "The Jetsetter Set",
    slug: "the-jetsetter-set",
    sku: "UX-SHT-001",
    category: "shirts",
    collection: "Global Energy",
    description: "Premium floral printed relaxed fit shirt.",
    price: 1899,
    discountPrice: 1499,

    images: [
      "/images/products/jetsetter/front.png",
      "/images/products/jetsetter/back.png"
    ],

    colors: [
      { name: "Cream", code: "#F1EADC" },
      { name: "Black", code: "#171717" }
    ],

    sizes: ["S", "M", "L", "XL"],
    tags: ["Casual", "Luxury"],
    stock: 30,
    isNewArrival: true,
    isFeatured: true,
    isBestSeller: false,
    status: true
  },

  {
    _id: "2",
    name: "Midnight Architect",
    slug: "midnight-architect",
    sku: "UX-JKT-001",
    category: "jackets",
    collection: "Sharp Layers",
    description: "Minimal premium black jacket with a modern silhouette.",
    price: 3499,
    discountPrice: 2999,

    images: [
      "/images/products/midnight/front.png",
      "/images/products/midnight/back.png"
    ],

    colors: [
      { name: "Black", code: "#171717" },
      { name: "Navy", code: "#202B39" }
    ],

    sizes: ["M", "L", "XL", "XXL"],
    tags: ["Modern", "Luxury"],
    stock: 20,
    isNewArrival: true,
    isFeatured: true,
    isBestSeller: true,
    status: true
  },

  {
    _id: "3",
    name: "Coastal Authority",
    slug: "coastal-authority",
    sku: "UX-SHT-002",
    category: "shirts",
    collection: "Laid-back Luxe",
    description: "Relaxed beige resort shirt with artistic floral detailing.",
    price: 1799,
    discountPrice: null,

    images: [
      "/images/products/coastal/front.png",
      "/images/products/coastal/back.png"
    ],

    colors: [
      { name: "Beige", code: "#D9CCB6" },
      { name: "Brown", code: "#654432" }
    ],

    sizes: ["S", "M", "L", "XL"],
    tags: ["Casual", "Luxury"],
    stock: 35,
    isNewArrival: true,
    isFeatured: false,
    isBestSeller: false,
    status: true
  },

  {
    _id: "4",
    name: "Silk Rebellion",
    slug: "silk-rebellion",
    sku: "UX-TEE-001",
    category: "tshirts",
    collection: "Soft Dominance",
    description: "Minimal sleeveless tee with a relaxed streetwear fit.",
    price: 1299,
    discountPrice: 999,

    images: [
      "/images/products/rebellion/front.png",
      "/images/products/rebellion/back.png"
    ],

    colors: [
      { name: "White", code: "#FFFFFF" },
      { name: "Black", code: "#171717" }
    ],

    sizes: ["S", "M", "L", "XL"],
    tags: ["Minimalist", "Streetwear"],
    stock: 45,
    isNewArrival: true,
    isFeatured: false,
    isBestSeller: true,
    status: true
  },

  {
    _id: "5",
    name: "Urban Zen",
    slug: "urban-zen",
    sku: "UX-SHT-003",
    category: "shirts",
    collection: "Balanced Boldness",
    description: "Premium relaxed blue shirt designed for everyday styling.",
    price: 1499,
    discountPrice: null,

    images: [
      "/images/products/urban-zen/front.png",
      "/images/products/urban-zen/back.png"
    ],

    colors: [
      { name: "Blue", code: "#7893A5" },
      { name: "Grey", code: "#777777" }
    ],

    sizes: ["S", "M", "L", "XL", "XXL"],
    tags: ["Modern", "Casual"],
    stock: 40,
    isNewArrival: true,
    isFeatured: true,
    isBestSeller: false,
    status: true
  },

  {
    _id: "6",
    name: "Concrete Mirage",
    slug: "concrete-mirage",
    sku: "UX-SHT-004",
    category: "shirts",
    collection: "Cold Fire",
    description: "Statement geometric printed shirt with a luxury streetwear fit.",
    price: 2499,
    discountPrice: 2199,

    images: [
      "/images/products/concrete/front.png",
      "/images/products/concrete/back.png"
    ],

    colors: [
      { name: "Black", code: "#171717" },
      { name: "Cream", code: "#F1EADC" }
    ],

    sizes: ["M", "L", "XL"],
    tags: ["Streetwear", "Luxury"],
    stock: 25,
    isNewArrival: true,
    isFeatured: true,
    isBestSeller: true,
    status: true
  }
];

export default products;