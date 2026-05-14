import mongoose from "mongoose";
import Product from "../lib/models/Product";
import { connectDB } from "../lib/mongodb";;  // ✅ use your existing connection

const MONGO_URI = process.env.MONGODB_URI!;

const sampleProducts = [
  {
    title: "HAVIT HV-G92 Gamepad",
    price: 120,
    oldPrice: 160,
    discount: "-40%",
    images: ["/gamepad.png"],
    category: "Gaming",
    brand: "Havit",
    stock: 25,
    rating: 4.5,
    numReviews: 88,
    isFeatured: true,
  },
  {
    title: "AK-900 Wired Keyboard",
    price: 960,
    oldPrice: 1160,
    discount: "-35%",
    images: ["/keyboard.png"],
    category: "Gaming",
    brand: "AK",
    stock: 15,
    rating: 4.2,
    numReviews: 75,
  },
  {
    title: "IPS LCD Gaming Monitor",
    price: 370,
    oldPrice: 400,
    discount: "-30%",
    images: ["/monitor.png"],
    category: "Electronics",
    brand: "LG",
    stock: 10,
    rating: 4.7,
    numReviews: 99,
  },
  {
    title: "S-Series Comfort Chair",
    price: 375,
    oldPrice: 400,
    discount: "-25%",
    images: ["/chair.png"],
    category: "Furniture",
    stock: 20,
    rating: 4.6,
    numReviews: 99,
  },

  // 🔥 RANDOM EXTRA PRODUCTS
  {
    title: "RGB Liquid CPU Cooler",
    price: 160,
    oldPrice: 170,
    images: ["/cooler.png"],
    category: "Electronics",
    stock: 18,
    rating: 4.3,
    numReviews: 65,
  },
  {
    title: "Gucci Duffle Bag",
    price: 960,
    oldPrice: 1160,
    images: ["/bag.png"],
    category: "Fashion",
    stock: 12,
    rating: 4.8,
    numReviews: 55,
  },
  {
    title: "North Coat",
    price: 260,
    oldPrice: 360,
    images: ["/coat.png"],
    category: "Fashion",
    stock: 30,
    rating: 4.1,
    numReviews: 40,
  },
  {
    title: "Bookshelf Wooden",
    price: 360,
    images: ["/shelf.png"],
    category: "Furniture",
    stock: 8,
    rating: 4.0,
    numReviews: 20,
  },
  {
    title: "Wireless Headphones",
    price: 220,
    images: ["/headphone.png"],
    category: "Electronics",
    stock: 25,
    rating: 4.4,
    numReviews: 70,
  },
  {
    title: "Smart Watch",
    price: 180,
    images: ["/watch.png"],
    category: "Electronics",
    stock: 40,
    rating: 4.2,
    numReviews: 60,
  },
  {
    title: "Gaming Mouse",
    price: 90,
    images: ["/mouse.png"],
    category: "Gaming",
    stock: 50,
    rating: 4.5,
    numReviews: 110,
  },
  {
    title: "Bluetooth Speaker",
    price: 140,
    images: ["/speaker.png"],
    category: "Electronics",
    stock: 22,
    rating: 4.6,
    numReviews: 95,
  },
  {
    title: "Perfume Oud",
    price: 130,
    images: ["/perfume.png"],
    category: "Fashion",
    stock: 16,
    rating: 4.3,
    numReviews: 48,
  },
  {
    title: "Laptop Backpack",
    price: 75,
    images: ["/bag2.png"],
    category: "Accessories",
    stock: 35,
    rating: 4.2,
    numReviews: 30,
  },
  {
    title: "LED Ring Light",
    price: 110,
    images: ["/light.png"],
    category: "Electronics",
    stock: 28,
    rating: 4.5,
    numReviews: 67,
  },
];

async function seedProducts() {
  try {
    await connectDB(); // ✅ use your mongodb.ts

    console.log("✅ MongoDB Connected");

    await Product.deleteMany();

    await Product.insertMany(sampleProducts);

    console.log("🔥 15 Products Inserted Successfully!");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
}

seedProducts();



// import { connectDB } from "../lib/mongodb";
// import Product from "../lib/models/Product";
// import Category from "../lib/models/category";
// import mongoose from "mongoose";

// // Step 1: Define categories
// const categoryData = [
//   { name: "Woman's Fashion", slug: "womans-fashion" },
//   { name: "Men's Fashion",   slug: "mens-fashion" },
//   { name: "Electronics",     slug: "electronics" },
//   { name: "Home & Lifestyle",slug: "home-lifestyle" },
//   { name: "Medicine",        slug: "medicine" },
//   { name: "Sports & Outdoor",slug: "sports-outdoor" },
//   { name: "Baby's & Toys",   slug: "babys-toys" },
//   { name: "Groceries & Pets",slug: "groceries-pets" },
//   { name: "Health & Beauty", slug: "health-beauty" },
//   { name: "Gaming",          slug: "gaming" },
//   { name: "Furniture",       slug: "furniture" },
//   { name: "Fashion",         slug: "fashion" },
//   { name: "Accessories",     slug: "accessories" },
// ];

// // Step 2: Products reference category by SLUG (resolved to ObjectId below)
// const sampleProducts = [
//   {
//     title: "HAVIT HV-G92 Gamepad",
//     price: 120, oldPrice: 160, discount: "-40%",
//     images: ["/gamepad.png"],
//     categorySlug: "gaming",
//     brand: "Havit", stock: 25, rating: 4.5, numReviews: 88, isFeatured: true,
//   },
//   {
//     title: "AK-900 Wired Keyboard",
//     price: 960, oldPrice: 1160, discount: "-35%",
//     images: ["/keyboard.png"],
//     categorySlug: "gaming",
//     brand: "AK", stock: 15, rating: 4.2, numReviews: 75,
//   },
//   {
//     title: "IPS LCD Gaming Monitor",
//     price: 370, oldPrice: 400, discount: "-30%",
//     images: ["/monitor.png"],
//     categorySlug: "electronics",
//     brand: "LG", stock: 10, rating: 4.7, numReviews: 99,
//   },
//   {
//     title: "S-Series Comfort Chair",
//     price: 375, oldPrice: 400, discount: "-25%",
//     images: ["/chair.png"],
//     categorySlug: "furniture",
//     stock: 20, rating: 4.6, numReviews: 99,
//   },
//   {
//     title: "RGB Liquid CPU Cooler",
//     price: 160, oldPrice: 170,
//     images: ["/cooler.png"],
//     categorySlug: "electronics",
//     stock: 18, rating: 4.3, numReviews: 65,
//   },
//   {
//     title: "Gucci Duffle Bag",
//     price: 960, oldPrice: 1160,
//     images: ["/bag.png"],
//     categorySlug: "fashion",
//     stock: 12, rating: 4.8, numReviews: 55,
//   },
//   {
//     title: "North Coat",
//     price: 260, oldPrice: 360,
//     images: ["/coat.png"],
//     categorySlug: "fashion",
//     stock: 30, rating: 4.1, numReviews: 40,
//   },
//   {
//     title: "Bookshelf Wooden",
//     price: 360,
//     images: ["/shelf.png"],
//     categorySlug: "furniture",
//     stock: 8, rating: 4.0, numReviews: 20,
//   },
//   {
//     title: "Wireless Headphones",
//     price: 220,
//     images: ["/headphone.png"],
//     categorySlug: "electronics",
//     stock: 25, rating: 4.4, numReviews: 70,
//   },
//   {
//     title: "Smart Watch",
//     price: 180,
//     images: ["/watch.png"],
//     categorySlug: "electronics",
//     stock: 40, rating: 4.2, numReviews: 60,
//   },
//   {
//     title: "Gaming Mouse",
//     price: 90,
//     images: ["/mouse.png"],
//     categorySlug: "gaming",
//     stock: 50, rating: 4.5, numReviews: 110,
//   },
//   {
//     title: "Bluetooth Speaker",
//     price: 140,
//     images: ["/speaker.png"],
//     categorySlug: "electronics",
//     stock: 22, rating: 4.6, numReviews: 95,
//   },
//   {
//     title: "Perfume Oud",
//     price: 130,
//     images: ["/perfume.png"],
//     categorySlug: "fashion",
//     stock: 16, rating: 4.3, numReviews: 48,
//   },
//   {
//     title: "Laptop Backpack",
//     price: 75,
//     images: ["/bag2.png"],
//     categorySlug: "accessories",
//     stock: 35, rating: 4.2, numReviews: 30,
//   },
//   {
//     title: "LED Ring Light",
//     price: 110,
//     images: ["/light.png"],
//     categorySlug: "electronics",
//     stock: 28, rating: 4.5, numReviews: 67,
//   },
// ];

// async function seedProducts() {
//   try {
//     await connectDB();
//     console.log("✅ MongoDB Connected");

//     // Clear old data
//     await Product.deleteMany();
//     await Category.deleteMany();
//     console.log("🗑️ Cleared old data");

//     // Insert categories and build slug→ObjectId map
//     const categoryMap: Record<string, mongoose.Types.ObjectId> = {};

//     for (const cat of categoryData) {
//       const created = await Category.create(cat);
//       categoryMap[cat.slug] = created._id;
//       console.log(`📁 Category: ${cat.name}`);
//     }

//     // Insert products with real category ObjectIds
//     const productsToInsert = sampleProducts.map(({ categorySlug, ...rest }) => ({
//       ...rest,
//       category: categoryMap[categorySlug], // ✅ ObjectId not string
//     }));

//     await Product.insertMany(productsToInsert);
//     console.log("🔥 15 Products Inserted Successfully!");

//     process.exit(0);
//   } catch (error) {
//     console.error("❌ Error:", error);
//     process.exit(1);
//   }
// }

// seedProducts();