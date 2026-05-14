



import { connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";
import mongoose from "mongoose";

export async function GET(req: Request) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const limit = searchParams.get("limit");

    const Product = mongoose.models.Product ||
      mongoose.model("Product", new mongoose.Schema({
        title:      String,
        price:      Number,
        images:     [String],
        rating:     Number,
        numReviews: Number,
        discount:   String,
        category:   String,
      }));

    // ✅ If limit param → return only that many (for homepage)
    // ✅ If no limit → return all (for product page)
    const query = Product.find().sort({ createdAt: -1 });
    if (limit) query.limit(Number(limit));

    const products = await query;
    return NextResponse.json(products);

  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}