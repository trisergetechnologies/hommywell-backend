/**
 * Client / production bootstrap — clean database with only:
 *   • 1 platform admin
 *   • 1 seller named "Hommywell"
 *
 * No demo products, categories, customers, carts, or orders.
 *
 *   npm run seed:client
 *   npm run seed:fresh   (alias)
 *
 * Dev dataset with 300 sample products: npm run seed
 * Wipe only: npm run seed:destroy
 */
import dotenv from "dotenv";
import mongoose from "mongoose";

import AuthSession from "./models/AuthSession.js";
import Cart from "./models/Cart.js";
import Category from "./models/Category.js";
import ContactMessage from "./models/ContactMessage.js";
import Order from "./models/Order.js";
import Product from "./models/Product.js";
import StorefrontSettings from "./models/StorefrontSettings.js";
import User from "./models/User.js";

dotenv.config();

const DEFAULT_PASSWORD = process.env.SEED_PASSWORD || "123456";
const SEED_ADMIN_EMAIL = process.env.SEED_ADMIN_EMAIL || "admin@hommywell.com";
const SEED_ADMIN_NAME = process.env.SEED_ADMIN_NAME || "Platform Admin";
const SEED_SELLER_EMAIL = process.env.SEED_SELLER_EMAIL || "seller@hommywell.com";
const SELLER_DISPLAY_NAME = "Hommywell";

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
};

const wipeAll = async () => {
  await Promise.all([
    User.deleteMany(),
    Category.deleteMany(),
    Product.deleteMany(),
    Cart.deleteMany(),
    Order.deleteMany(),
    AuthSession.deleteMany(),
    StorefrontSettings.deleteMany(),
    ContactMessage.deleteMany(),
  ]);
};

const seedClient = async () => {
  try {
    await connectDB();
    await wipeAll();
    console.log("Database wiped.");

    const admin = await User.create({
      name: SEED_ADMIN_NAME,
      email: SEED_ADMIN_EMAIL,
      password: DEFAULT_PASSWORD,
      role: "admin",
      roles: ["admin"],
    });

    const seller = await User.create({
      name: SELLER_DISPLAY_NAME,
      email: SEED_SELLER_EMAIL,
      password: DEFAULT_PASSWORD,
      role: "seller",
      roles: ["seller"],
    });

    await StorefrontSettings.create({ mode: "live" });

    console.log("");
    console.log("✅ Client bootstrap complete — admin + Hommywell seller only.");
    console.log("");
    if (DEFAULT_PASSWORD === "123456" && !process.env.SEED_PASSWORD) {
      console.log("⚠️  Using default password 123456 — set SEED_PASSWORD before production.");
      console.log("");
    }
    console.log("═══ Dashboard — Platform admin ═══");
    console.log("  URL:      https://admin.hommywell.com/auth");
    console.log("  Role:     Platform admin");
    console.log(`  Email:    ${admin.email}`);
    console.log(`  Password: ${DEFAULT_PASSWORD}`);
    console.log("");
    console.log("═══ Dashboard — Seller ═══");
    console.log("  Role:     Seller");
    console.log(`  Name:     ${seller.name}`);
    console.log(`  Email:    ${seller.email}`);
    console.log(`  Password: ${DEFAULT_PASSWORD}`);
    console.log("");
    console.log("Next steps for the client:");
    console.log("  1. Sign in as admin → create categories");
    console.log("  2. Sign in as seller → add products");
    console.log("  3. Customers register on the storefront");
    console.log("");
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedClient();
