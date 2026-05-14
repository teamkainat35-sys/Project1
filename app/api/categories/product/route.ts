import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Product from "@/lib/models/Product";

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const categoryId = searchParams.get("categoryId");

    if (!categoryId) {
      return NextResponse.json(
        { products: [], error: "categoryId is required" },
        { status: 400 }
      );
    }

    // ✅ Raw string match — no ObjectId conversion
    const products = await Product.find({ category: categoryId })
      .sort({ createdAt: -1 })
      .lean();

    const shaped = products.map((p: any) => ({
      _id:      p._id.toString(),
      title:    p.title,
      price:    p.price,
      oldPrice: p.oldPrice ?? null,
      discount: p.discount ?? null,
      images:   p.images,
      stock:    p.stock,
      rating:   p.rating,
    }));

    return NextResponse.json({ products: shaped });

  } catch (error: any) {
    console.error("❌ Products by Category Error:", error);
    return NextResponse.json(
      { products: [], error: error.message },
      { status: 500 }
    );
  }
}