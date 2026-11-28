/**
 * DEV full dataset — Hommywell electronics catalog, sellers, test customer, orders.
 * For empty client bootstrap use: npm run seed:client
 */
import dotenv from "dotenv";
import mongoose from "mongoose";

import Cart from "./models/Cart.js";
import Category from "./models/Category.js";
import AuthSession from "./models/AuthSession.js";
import Order from "./models/Order.js";
import Product from "./models/Product.js";
import ProductFieldOptions from "./models/ProductFieldOptions.js";
import User from "./models/User.js";
import StorefrontSettings from "./models/StorefrontSettings.js";
import {
  DEFAULT_PRODUCT_FIELD_OPTIONS,
  normalizeOptionsObject,
} from "./config/productFieldOptionsDefaults.js";
import { calculateCartTotals } from "./services/pricingService.js";

dotenv.config();

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
};

/** Match HERO_SLIDE_LIMIT (default 5) so GET /public/hero always has featured rows after seed. */
const HERO_FEATURED_COUNT = Math.min(
  Math.max(Math.floor(Number(process.env.HERO_SLIDE_LIMIT) || 5), 1),
  12,
);
const DEFAULT_PASSWORD = process.env.SEED_PASSWORD || "123456";
const SEED_ADMIN_EMAIL = process.env.SEED_ADMIN_EMAIL || "admin@hommywell.com";
const SEED_SELLER_EMAIL = process.env.SEED_SELLER_EMAIL || "seller@hommywell.com";
const SEED_SELLER2_EMAIL = process.env.SEED_SELLER2_EMAIL || "seller2@hommywell.com";

const baseCategories = [
  {
    name: "Heaters",
    slug: "heaters",
    description: "Room heaters and radiators for warm winter days",
    tagline: "Winter Comfort",
    image:
      "https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?w=700&auto=format&fit=crop&q=85",
  },
  {
    name: "Geysers",
    slug: "geysers",
    description: "Instant and storage geysers for hot water at home",
    tagline: "Hot Water",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=700&auto=format&fit=crop&q=85",
  },
  {
    name: "Bulbs",
    slug: "bulbs",
    description: "LED and emergency bulbs for bright, efficient lighting",
    tagline: "Home Lighting",
    image:
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=700&auto=format&fit=crop&q=85",
  },
  {
    name: "Fans",
    slug: "fans",
    description: "Ceiling, pedestal, and table fans for everyday airflow",
    tagline: "Cooling",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&auto=format&fit=crop&q=85",
  },
];

const galleryExtras = {
  heaters: [
    "https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?w=800&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1513691318900-23ae5479ad4b?w=800&auto=format&fit=crop&q=80",
  ],
  geysers: [
    "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1631889993959-41b4e9c6e3c5?w=800&auto=format&fit=crop&q=80",
  ],
  bulbs: [
    "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=800&auto=format&fit=crop&q=80",
  ],
  fans: [
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&auto=format&fit=crop&q=80",
  ],
};

const catalogProducts = [
  {
    name: "Room Heater 2000W",
    slug: "room-heater-2000w",
    categorySlug: "heaters",
    price: 2499,
    mrp: 3499,
    rating: 4.5,
    badge: "Best Seller",
    description:
      "Fast-heating room heater with adjustable thermostat and tip-over protection for winter comfort.",
    powerRating: "2000W",
    capacity: "Single unit",
    material: "ABS plastic",
    energyRating: "3 Star",
  },
  {
    name: "Oil Filled Radiator Heater",
    slug: "oil-filled-radiator-heater",
    categorySlug: "heaters",
    price: 5999,
    mrp: 7499,
    rating: 4.6,
    badge: "Popular",
    description:
      "Silent oil-filled radiator that keeps rooms warm longer with low running noise.",
    powerRating: "2500W",
    capacity: "Single unit",
    material: "Metal body",
    energyRating: "4 Star",
  },
  {
    name: "Instant Water Geyser 3L",
    slug: "instant-water-geyser-3l",
    categorySlug: "geysers",
    price: 3299,
    mrp: 4299,
    rating: 4.4,
    badge: "Trending",
    description:
      "Compact instant geyser for quick hot water in kitchens and bathrooms.",
    powerRating: "3000W",
    capacity: "3L",
    material: "ABS plastic",
    energyRating: "3 Star",
  },
  {
    name: "Storage Water Geyser 15L",
    slug: "storage-water-geyser-15l",
    categorySlug: "geysers",
    price: 7499,
    mrp: 8999,
    rating: 4.7,
    badge: "Top Rated",
    description:
      "Energy-efficient storage geyser with rust-proof tank and high pressure suitability.",
    powerRating: "2000W",
    capacity: "15L",
    material: "Stainless steel",
    energyRating: "5 Star",
  },
  {
    name: "LED Bulb Pack of 4",
    slug: "led-bulb-pack-of-4",
    categorySlug: "bulbs",
    price: 499,
    mrp: 799,
    rating: 4.3,
    badge: "Value Pack",
    description:
      "Bright, low-power LED bulbs for everyday home lighting with long life.",
    powerRating: "9W",
    capacity: "Pack of 4",
    material: "Plastic + metal",
    energyRating: "5 Star",
  },
  {
    name: "Smart LED Bulb Warm White",
    slug: "smart-led-bulb-warm-white",
    categorySlug: "bulbs",
    price: 699,
    mrp: 999,
    rating: 4.2,
    description:
      "Warm-white LED bulb that softens room light and cuts electricity use.",
    powerRating: "12W",
    capacity: "Single unit",
    material: "Plastic + metal",
    energyRating: "5 Star",
  },
  {
    name: "Ceiling Fan 1200mm",
    slug: "ceiling-fan-1200mm",
    categorySlug: "fans",
    price: 2199,
    mrp: 2999,
    rating: 4.5,
    badge: "Best Seller",
    description:
      "High-airflow ceiling fan with rust-resistant finish for year-round comfort.",
    powerRating: "75W",
    capacity: "Single unit",
    material: "Metal body",
    energyRating: "3 Star",
  },
  {
    name: "Pedestal Fan with Timer",
    slug: "pedestal-fan-with-timer",
    categorySlug: "fans",
    price: 2799,
    mrp: 3599,
    rating: 4.4,
    badge: "New Arrival",
    description:
      "Adjustable pedestal fan with oscillation and timer for flexible cooling.",
    powerRating: "60W",
    capacity: "Single unit",
    material: "ABS plastic",
    energyRating: "3 Star",
  },
  {
    name: "Halogen Room Heater",
    slug: "halogen-room-heater",
    categorySlug: "heaters",
    price: 1799,
    mrp: 2499,
    rating: 4.1,
    description:
      "Instant halogen heat for small rooms, bathrooms, and quick warm-ups.",
    powerRating: "1200W",
    capacity: "Single unit",
    material: "Metal body",
    energyRating: "2 Star",
  },
  {
    name: "Gas Geyser 6L",
    slug: "gas-geyser-6l",
    categorySlug: "geysers",
    price: 5499,
    mrp: 6499,
    rating: 4.3,
    description:
      "Reliable gas geyser with safety cut-off for steady hot water supply.",
    powerRating: "N/A",
    capacity: "6L",
    material: "Mild steel",
    energyRating: "BEE compliant",
  },
  {
    name: "Rechargeable Emergency Bulb",
    slug: "rechargeable-emergency-bulb",
    categorySlug: "bulbs",
    price: 899,
    mrp: 1299,
    rating: 4.6,
    badge: "Useful",
    description: "Emergency LED bulb with backup light during power cuts.",
    powerRating: "15W",
    capacity: "Single unit",
    material: "ABS plastic",
    energyRating: "Not rated",
  },
  {
    name: "Table Fan Compact",
    slug: "table-fan-compact",
    categorySlug: "fans",
    price: 1499,
    mrp: 1999,
    rating: 4.2,
    description: "Compact table fan for desks, kitchens, and personal airflow.",
    powerRating: "50W",
    capacity: "Single unit",
    material: "ABS plastic",
    energyRating: "3 Star",
  },
  {
    name: "Convector Heater Slim",
    slug: "convector-heater-slim",
    categorySlug: "heaters",
    price: 3999,
    mrp: 4999,
    rating: 4.4,
    badge: "New",
    description: "Slim convector heater that warms rooms evenly with low noise.",
    powerRating: "2000W",
    capacity: "Single unit",
    material: "Metal body",
    energyRating: "4 Star",
  },
  {
    name: "Storage Water Geyser 25L",
    slug: "storage-water-geyser-25l",
    categorySlug: "geysers",
    price: 9999,
    mrp: 11999,
    rating: 4.8,
    badge: "Family Size",
    description:
      "Larger storage geyser for family bathrooms and high water demand.",
    powerRating: "2000W",
    capacity: "25L",
    material: "Stainless steel",
    energyRating: "5 Star",
  },
  {
    name: "Decorative LED Bulb Round",
    slug: "decorative-led-bulb-round",
    categorySlug: "bulbs",
    price: 349,
    mrp: 499,
    rating: 4.1,
    description:
      "Soft round LED bulb for living rooms and decorative fixtures.",
    powerRating: "9W",
    capacity: "Single unit",
    material: "Plastic + metal",
    energyRating: "5 Star",
  },
  {
    name: "Wall Fan High Speed",
    slug: "wall-fan-high-speed",
    categorySlug: "fans",
    price: 2499,
    mrp: 3199,
    rating: 4.5,
    badge: "Powerful",
    description:
      "High-speed wall fan with oscillation for kitchens and shops.",
    powerRating: "55W",
    capacity: "Single unit",
    material: "Metal body",
    energyRating: "3 Star",
  },
];

const slugify = (name) =>
  String(name)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const makeProduct = ({ item, index, categoryMap, sellerIds }) => {
  const category = categoryMap.get(item.categorySlug);
  const extras = galleryExtras[item.categorySlug] || [];
  const images = [
    {
      url: extras[0] || "https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?w=800&auto=format&fit=crop&q=80",
      alt: item.name,
    },
    ...(extras[1]
      ? [{ url: extras[1], alt: `${item.name} — alternate view` }]
      : []),
  ];

  return {
    publicId: `prd_seed_${String(index + 1).padStart(6, "0")}`,
    name: item.name,
    slug: item.slug || slugify(item.name),
    description: item.description,
    price: item.price,
    mrp: item.mrp,
    stock: 25 + (index % 20),
    sku: `HW-${String(index + 1).padStart(4, "0")}`,
    brand: "Hommywell",
    color: index % 2 === 0 ? "White" : "Black",
    powerRating: item.powerRating,
    capacity: item.capacity,
    voltage: "220-240V AC",
    material: item.material,
    energyRating: item.energyRating,
    warranty: "1 year",
    dimensions: "Standard",
    careInstructions: "Unplug before cleaning",
    safetyNotes: "Follow local electrical safety norms",
    rating: item.rating,
    badge: item.badge,
    images,
    variants: [],
    categories: [category._id],
    seller: sellerIds[index % sellerIds.length],
    isFeatured: index < HERO_FEATURED_COUNT,
    isActive: true,
    gstPercent: 18,
  };
};

const createCartFromProducts = (products, sellerId) => {
  const first = products[0];
  const second = products[1];

  const items = [
    {
      product: first._id,
      seller: sellerId,
      name: first.name,
      image: first.images?.[0]?.url || "",
      price: first.price,
      mrp: first.mrp,
      quantity: 2,
      subtotal: first.price * 2,
    },
    {
      product: second._id,
      seller: sellerId,
      name: second.name,
      image: second.images?.[0]?.url || "",
      price: second.price,
      mrp: second.mrp,
      quantity: 1,
      subtotal: second.price,
    },
  ];

  const totals = calculateCartTotals(items);
  return { items, ...totals };
};

const createOrders = ({ customerId, sellerId, products }) => {
  const now = Date.now();
  const shippingAddress = {
    fullName: "Customer One",
    phone: "9999999999",
    street: "12 Hommywell Avenue",
    city: "Jaipur",
    state: "Rajasthan",
    postalCode: "302001",
    country: "India",
  };

  return Array.from({ length: 5 }).map((_, i) => {
    const p1 = products[(i * 2) % products.length];
    const p2 = products[(i * 2 + 1) % products.length];
    const qa = 1 + (i % 2);

    const items = [
      {
        productId: p1._id,
        name: p1.name,
        image: p1.images?.[0]?.url || "",
        price: p1.price,
        mrp: p1.mrp,
        quantity: qa,
        subtotal: p1.price * qa,
        seller: sellerId,
      },
      {
        productId: p2._id,
        name: p2.name,
        image: p2.images?.[0]?.url || "",
        price: p2.price,
        mrp: p2.mrp,
        quantity: 1,
        subtotal: p2.price,
        seller: sellerId,
      },
    ];

    const totals = calculateCartTotals(items);

    return {
      user: customerId,
      orderNumber: `HW-${now}-${String(i + 1).padStart(3, "0")}`,
      items,
      shippingAddress,
      ...totals,
      paymentMethod: i % 3 === 0 ? "online" : "cod",
      paymentStatus: i % 3 === 0 ? "paid" : "pending",
      orderStatus: i % 4 === 0 ? "confirmed" : "placed",
    };
  });
};

const seedData = async () => {
  try {
    await connectDB();

    await Promise.all([
      User.deleteMany(),
      Category.deleteMany(),
      Product.deleteMany(),
      Cart.deleteMany(),
      Order.deleteMany(),
      AuthSession.deleteMany(),
      StorefrontSettings.deleteMany(),
      ProductFieldOptions.deleteMany(),
    ]);

    console.log("Database cleaned");

    await ProductFieldOptions.create({
      options: normalizeOptionsObject(DEFAULT_PRODUCT_FIELD_OPTIONS),
    });

    // Single-operator shop: admin also holds seller so they can manage catalog.
    const admin = await User.create({
      name: "Platform Admin",
      email: SEED_ADMIN_EMAIL,
      password: DEFAULT_PASSWORD,
      role: "admin",
      roles: ["admin", "seller", "customer"],
    });

    const seller1 = await User.create({
      name: "Hommywell",
      email: SEED_SELLER_EMAIL,
      password: DEFAULT_PASSWORD,
      role: "seller",
      roles: ["seller", "customer"],
      phone: "9000000001",
    });

    const seller2 = await User.create({
      name: "Hommywell Outlet 2",
      email: SEED_SELLER2_EMAIL,
      password: DEFAULT_PASSWORD,
      role: "seller",
      roles: ["seller", "customer"],
      phone: "9000000002",
    });

    const customer = await User.create({
      name: "Customer One",
      email: "customer@hommywell.com",
      password: DEFAULT_PASSWORD,
      role: "customer",
      roles: ["customer"],
      phone: "9999999999",
      addresses: [
        {
          slug: "home",
          fullName: "Customer One",
          phone: "9999999999",
          street: "12 Hommywell Avenue",
          city: "Jaipur",
          state: "Rajasthan",
          postalCode: "302001",
          country: "India",
          isDefault: true,
        },
      ],
    });

    console.log("Users seeded", {
      admin: admin.email,
      sellers: 2,
      customer: customer.email,
    });

    const categories = await Category.insertMany(baseCategories);
    const categoryMap = new Map(categories.map((c) => [c.slug, c]));
    console.log(`Categories seeded: ${categories.length}`);

    const productsInput = catalogProducts.map((item, i) =>
      makeProduct({
        item,
        index: i,
        categoryMap,
        sellerIds: [seller1._id, seller2._id],
      }),
    );

    const products = await Product.insertMany(productsInput);
    console.log(`Products seeded: ${products.length}`);

    const cartPayload = createCartFromProducts(products, seller1._id);
    await Cart.create({
      user: customer._id,
      ...cartPayload,
    });
    console.log("Cart seeded");

    const ordersPayload = createOrders({
      customerId: customer._id,
      sellerId: seller1._id,
      products,
    });
    await Order.insertMany(ordersPayload);
    console.log(`Orders seeded: ${ordersPayload.length}`);

    await StorefrontSettings.create({ mode: "live" });
    console.log("Storefront settings: created (mode: live)");

    console.log("✅ Seeding completed successfully");
    console.log("");
    console.log("═══ Hommywell local credentials ═══");
    console.log("  NEXT_PUBLIC_API_URL=http://localhost:4600/api/v1");
    console.log(`  Admin:    ${SEED_ADMIN_EMAIL} / ${DEFAULT_PASSWORD}`);
    console.log(`  Seller:   ${SEED_SELLER_EMAIL} / ${DEFAULT_PASSWORD}`);
    console.log(`  Customer: customer@hommywell.com / ${DEFAULT_PASSWORD}`);
    console.log("");
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

if (process.argv[2] === "--destroy") {
  connectDB().then(async () => {
    await Promise.all([
      User.deleteMany(),
      Category.deleteMany(),
      Product.deleteMany(),
      Cart.deleteMany(),
      Order.deleteMany(),
      AuthSession.deleteMany(),
      StorefrontSettings.deleteMany(),
      ProductFieldOptions.deleteMany(),
    ]);
    console.log("❌ All data destroyed");
    process.exit(0);
  });
} else {
  seedData();
}
