// app/api/seed/route.ts

import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Category from "@/lib/models/category";
import Product from "@/lib/models/Product";

// ─── CATEGORIES ───────────────────────────────────────
const categoriesData = [
  { name: "Woman's Fashion",  slug: "womans-fashion"  },
  { name: "Men's Fashion",    slug: "mens-fashion"    },
  { name: "Electronics",      slug: "electronics"     },
  { name: "Home & Lifestyle", slug: "home-lifestyle"  },
  { name: "Medicine",         slug: "medicine"        },
  { name: "Sports & Outdoor", slug: "sports-outdoor"  },
  { name: "Baby's & Toys",    slug: "babys-toys"      },
  { name: "Groceries & Pets", slug: "groceries-pets"  },
  { name: "Health & Beauty",  slug: "health-beauty"   },
  { name: "Gaming",           slug: "gaming"          },
  { name: "Furniture",        slug: "furniture"       },
  { name: "Fashion",          slug: "fashion"         },
  { name: "Accessories",      slug: "accessories"     },
];

// ─── PRODUCTS ─────────────────────────────────────────
const sampleProducts = [
  // Woman's Fashion
  { title: "Floral Summer Dress",       description: "Light and breezy floral dress perfect for summer",      price: 49,  oldPrice: 80,   discount: "-35%", images: ["/dress.png"],        categorySlug: "womans-fashion",  brand: "Zara",          stock: 25,  rating: 4.5, numReviews: 88,  isFeatured: true, sizes: ["XS","S","M","L","XL"], colors: ["red","white","blue"]          },
  { title: "Classic Leather Handbag",   description: "Genuine leather handbag with gold hardware",            price: 89,  oldPrice: 120,  discount: "-25%", images: ["/bag.png"],          categorySlug: "womans-fashion",  brand: "Coach",         stock: 10,  rating: 4.3, numReviews: 55,                    colors: ["black","brown","beige"]       },
  { title: "High Waist Skinny Jeans",   description: "Stretch denim high waist skinny fit jeans",            price: 55,  oldPrice: 75,   discount: "-26%", images: ["/jeans.png"],        categorySlug: "womans-fashion",  brand: "H&M",           stock: 40,  rating: 4.2, numReviews: 70,  sizes: ["XS","S","M","L"],      colors: ["blue","black","grey"]         },

  // Men's Fashion
  { title: "Slim Fit Chinos",           description: "Comfortable slim fit cotton chino trousers",           price: 39,  oldPrice: 60,   discount: "-35%", images: ["/chinos.png"],       categorySlug: "mens-fashion",    brand: "Levi's",        stock: 30,  rating: 4.2, numReviews: 40,  sizes: ["S","M","L","XL","XXL"],colors: ["beige","navy","olive"]        },
  { title: "Oxford Dress Shirt",        description: "Classic white oxford button-down dress shirt",         price: 34,  oldPrice: 50,   discount: "-30%", images: ["/shirt.png"],        categorySlug: "mens-fashion",    brand: "Ralph Lauren",  stock: 20,  rating: 4.4, numReviews: 60,  sizes: ["S","M","L","XL"],      colors: ["white","light blue","pink"]   },
  { title: "Leather Casual Sneakers",   description: "Premium leather low-top casual sneakers",             price: 79,  oldPrice: 110,  discount: "-28%", images: ["/sneakers.png"],     categorySlug: "mens-fashion",    brand: "Nike",          stock: 18,  rating: 4.6, numReviews: 95,  sizes: ["40","41","42","43"],    colors: ["white","black","grey"]        },

  // Electronics
  { title: "Wireless Earbuds Pro",      description: "Active noise cancelling wireless earbuds 30hr",       price: 59,  oldPrice: 90,   discount: "-34%", images: ["/earbuds.png"],      categorySlug: "electronics",     brand: "Sony",          stock: 15,  rating: 4.6, numReviews: 99,  isFeatured: true,               colors: ["black","white"]               },
  { title: "Smart Watch Series 5",      description: "Fitness tracking smart watch heart rate monitor",     price: 129, oldPrice: 180,  discount: "-28%", images: ["/watch.png"],        categorySlug: "electronics",     brand: "Samsung",       stock: 8,   rating: 4.7, numReviews: 120,                   colors: ["black","silver","gold"]       },
  { title: "IPS LCD Gaming Monitor",    description: "144Hz 1ms IPS gaming monitor full HD",               price: 370, oldPrice: 400,  discount: "-8%",  images: ["/monitor.png"],      categorySlug: "electronics",     brand: "LG",            stock: 10,  rating: 4.7, numReviews: 99                                                                 },
  { title: "Wireless Headphones",       description: "Premium sound over-ear wireless headphones",          price: 220, oldPrice: 280,  discount: "-21%", images: ["/headphone.png"],    categorySlug: "electronics",     brand: "Sony",          stock: 25,  rating: 4.4, numReviews: 70                                                                 },
  { title: "Bluetooth Speaker",         description: "360 degree sound portable bluetooth speaker",          price: 140, oldPrice: 180,  discount: "-22%", images: ["/speaker.png"],      categorySlug: "electronics",     brand: "JBL",           stock: 22,  rating: 4.6, numReviews: 95                                                                 },
  { title: "RGB Liquid CPU Cooler",     description: "High performance RGB liquid CPU cooler",              price: 160, oldPrice: 170,  discount: "-6%",  images: ["/cooler.png"],       categorySlug: "electronics",                             stock: 18,  rating: 4.3, numReviews: 65                                                                 },
  { title: "LED Ring Light",            description: "Professional LED ring light for streaming",            price: 110, oldPrice: 150,  discount: "-26%", images: ["/light.png"],        categorySlug: "electronics",                             stock: 28,  rating: 4.5, numReviews: 67                                                                 },

  // Home & Lifestyle
  { title: "Scented Candle Gift Set",   description: "Set of 3 luxury soy wax scented candles",            price: 24,  oldPrice: 35,   discount: "-30%", images: ["/candle.png"],       categorySlug: "home-lifestyle",  brand: "Yankee",        stock: 40,  rating: 4.1, numReviews: 30                                                                 },
  { title: "Soft Fleece Throw Blanket", description: "Ultra soft fleece throw blanket 150x200cm",          price: 34,  oldPrice: 50,   discount: "-32%", images: ["/blanket.png"],      categorySlug: "home-lifestyle",                          stock: 18,  rating: 4.3, numReviews: 45,                    colors: ["grey","cream","navy"]         },
  { title: "Ceramic Coffee Mug Set",    description: "Set of 4 handcrafted ceramic coffee mugs",           price: 28,  oldPrice: 40,   discount: "-30%", images: ["/mugs.png"],         categorySlug: "home-lifestyle",                          stock: 35,  rating: 4.4, numReviews: 60,                    colors: ["white","black","terracotta"]  },
  { title: "Bookshelf Wooden",          description: "5-tier solid wood bookshelf storage unit",            price: 360, oldPrice: 420,  discount: "-14%", images: ["/shelf.png"],        categorySlug: "home-lifestyle",                          stock: 8,   rating: 4.0, numReviews: 20                                                                 },

  // Medicine
  { title: "Vitamin C 1000mg 60 tabs",  description: "Daily immune support vitamin C supplement",          price: 14,  oldPrice: 20,   discount: "-30%", images: ["/vitaminc.png"],     categorySlug: "medicine",        brand: "Nature's Best", stock: 100, rating: 4.5, numReviews: 200, isFeatured: true                                               },
  { title: "Complete First Aid Kit",    description: "50-piece professional first aid kit with case",      price: 22,  oldPrice: 30,   discount: "-26%", images: ["/firstaid.png"],     categorySlug: "medicine",                                stock: 50,  rating: 4.4, numReviews: 88                                                                 },
  { title: "Omega 3 Fish Oil 90 caps",  description: "High strength omega 3 fish oil supplement",          price: 18,  oldPrice: 25,   discount: "-28%", images: ["/omega3.png"],       categorySlug: "medicine",        brand: "Holland",       stock: 75,  rating: 4.6, numReviews: 150                                                                },

  // Sports & Outdoor
  { title: "Premium Yoga Mat",          description: "6mm thick premium non-slip yoga mat with strap",     price: 29,  oldPrice: 45,   discount: "-35%", images: ["/yogamat.png"],      categorySlug: "sports-outdoor",  brand: "Lululemon",     stock: 35,  rating: 4.6, numReviews: 75,                    colors: ["purple","black","blue","pink"]},
  { title: "Insulated Water Bottle 1L", description: "Stainless steel bottle keeps cold 24hrs",            price: 19,  oldPrice: 30,   discount: "-36%", images: ["/bottle.png"],       categorySlug: "sports-outdoor",                          stock: 60,  rating: 4.5, numReviews: 110,                   colors: ["black","white","red","blue"]  },
  { title: "Resistance Bands Set x5",   description: "Set of 5 resistance bands with carrying bag",        price: 24,  oldPrice: 35,   discount: "-31%", images: ["/bands.png"],        categorySlug: "sports-outdoor",                          stock: 45,  rating: 4.4, numReviews: 90                                                                 },

  // Baby's & Toys
  { title: "Wooden Block Set 30pc",     description: "Educational colourful wooden building blocks",       price: 24,  oldPrice: 35,   discount: "-30%", images: ["/blocks.png"],       categorySlug: "babys-toys",                              stock: 22,  rating: 4.3, numReviews: 50                                                                 },
  { title: "Plush Soft Teddy Bear",     description: "Hypoallergenic super soft stuffed teddy bear 40cm", price: 17,  oldPrice: 25,   discount: "-32%", images: ["/teddy.png"],        categorySlug: "babys-toys",                              stock: 45,  rating: 4.7, numReviews: 95,                    colors: ["brown","white","pink"]        },
  { title: "Baby Musical Mobile",       description: "Crib musical mobile with soft toys and night light", price: 38,  oldPrice: 55,   discount: "-30%", images: ["/mobile.png"],       categorySlug: "babys-toys",                              stock: 15,  rating: 4.5, numReviews: 65                                                                 },

  // Groceries & Pets
  { title: "Organic Rolled Oats 1kg",   description: "100% whole grain certified organic rolled oats",    price: 6,   oldPrice: 10,   discount: "-40%", images: ["/oats.png"],         categorySlug: "groceries-pets",  brand: "Quaker",        stock: 80,  rating: 4.2, numReviews: 60                                                                 },
  { title: "Premium Dog Food 5kg",      description: "High protein balanced nutrition dry dog food",       price: 34,  oldPrice: 50,   discount: "-32%", images: ["/dogfood.png"],      categorySlug: "groceries-pets",  brand: "Pedigree",      stock: 30,  rating: 4.5, numReviews: 80                                                                 },
  { title: "Cat Litter Ultra 10L",      description: "Odour control ultra clumping cat litter",            price: 12,  oldPrice: 18,   discount: "-33%", images: ["/litter.png"],       categorySlug: "groceries-pets",  brand: "Catsan",        stock: 55,  rating: 4.3, numReviews: 45                                                                 },

  // Health & Beauty
  { title: "SPF 50 Daily Moisturizer",  description: "Lightweight daily moisturizer with SPF 50",         price: 18,  oldPrice: 28,   discount: "-35%", images: ["/moisturizer.png"],  categorySlug: "health-beauty",   brand: "CeraVe",        stock: 55,  rating: 4.4, numReviews: 70                                                                 },
  { title: "Tinted Lip Balm Set x5",    description: "Set of 5 SPF15 tinted moisturising lip balms",      price: 9,   oldPrice: 15,   discount: "-40%", images: ["/lipbalm.png"],      categorySlug: "health-beauty",                           stock: 70,  rating: 4.6, numReviews: 90,                    colors: ["rose","coral","nude","red"]   },
  { title: "Vitamin E Hair Oil 100ml",   description: "Nourishing vitamin E argan hair treatment oil",     price: 14,  oldPrice: 22,   discount: "-36%", images: ["/hairoil.png"],      categorySlug: "health-beauty",   brand: "OGX",           stock: 40,  rating: 4.5, numReviews: 85                                                                 },

  // Gaming
  { title: "HAVIT HV-G92 Gamepad",      description: "Ergonomic wired gamepad with vibration feedback",   price: 120, oldPrice: 160,  discount: "-40%", images: ["/gamepad.png"],      categorySlug: "gaming",          brand: "Havit",         stock: 25,  rating: 4.5, numReviews: 88,  isFeatured: true                                               },
  { title: "AK-900 Wired Keyboard",     description: "Mechanical wired gaming keyboard RGB backlit",       price: 960, oldPrice: 1160, discount: "-35%", images: ["/keyboard.png"],     categorySlug: "gaming",          brand: "AK",            stock: 15,  rating: 4.2, numReviews: 75                                                                 },
  { title: "Gaming Mouse",              description: "High precision RGB gaming mouse 16000 DPI",          price: 90,  oldPrice: 120,  discount: "-25%", images: ["/mouse.png"],        categorySlug: "gaming",                                  stock: 50,  rating: 4.5, numReviews: 110,                   colors: ["black","white"]               },

  // Furniture
  { title: "S-Series Comfort Chair",    description: "Ergonomic office chair lumbar support",              price: 375, oldPrice: 400,  discount: "-25%", images: ["/chair.png"],        categorySlug: "furniture",                               stock: 20,  rating: 4.6, numReviews: 99,                    colors: ["black","grey","white"]        },

  // Fashion
  { title: "Gucci Duffle Bag",          description: "Premium luxury duffle travel bag",                   price: 960, oldPrice: 1160, discount: "-17%", images: ["/bag.png"],          categorySlug: "fashion",                                 stock: 12,  rating: 4.8, numReviews: 55                                                                 },
  { title: "North Coat",               description: "Warm winter north face style coat",                   price: 260, oldPrice: 360,  discount: "-28%", images: ["/coat.png"],         categorySlug: "fashion",                                 stock: 30,  rating: 4.1, numReviews: 40,                    colors: ["black","navy","grey"]         },
  { title: "Perfume Oud",              description: "Luxury Arabic oud woody fragrance 100ml",             price: 130, oldPrice: 180,  discount: "-28%", images: ["/perfume.png"],      categorySlug: "fashion",                                 stock: 16,  rating: 4.3, numReviews: 48                                                                 },

  // Accessories
  { title: "Laptop Backpack",          description: "Water resistant laptop backpack 15.6 inch",           price: 75,  oldPrice: 100,  discount: "-25%", images: ["/bag2.png"],         categorySlug: "accessories",                             stock: 35,  rating: 4.2, numReviews: 30,                    colors: ["black","grey","navy"]         },
];

// ─── SEED ROUTE ───────────────────────────────────────
export async function GET() {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { success: false, error: "Seed not allowed in production" },
      { status: 403 }
    );
  }

  try {
    await connectDB();

    await Product.deleteMany();
    await Category.deleteMany();

    // ✅ Seed categories → build slug:id STRING map
    const categoryMap: Record<string, string> = {};
    for (const cat of categoriesData) {
      const created = await Category.create(cat);
      categoryMap[cat.slug] = created._id.toString(); // ✅ store as string
    }

    // ✅ Products store category as plain string
    const productsToInsert = sampleProducts.map(({ categorySlug, ...rest }) => ({
      ...rest,
      category: categoryMap[categorySlug], // ✅ string, not ObjectId
    }));

    await Product.insertMany(productsToInsert);

    return NextResponse.json({
      success: true,
      categoriesInserted: categoriesData.length,
      productsInserted: sampleProducts.length,
      message: `✅ ${categoriesData.length} categories and ${sampleProducts.length} products seeded!`,
    });

  } catch (error: any) {
    console.error("❌ Seed Error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}