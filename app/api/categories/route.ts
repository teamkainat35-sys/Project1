import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Category from "@/lib/models/category";

export async function GET() {
  try {
    await connectDB();

    const categories = await Category.find().sort({ name: 1 }).lean();

    const shaped = categories.map((cat: any) => ({
      id:   cat._id.toString(),
      name: cat.name,
      slug: cat.slug,
    }));

    return NextResponse.json({ categories: shaped });

  } catch (error: any) {
    console.error("❌ Categories Error:", error);
    return NextResponse.json(
      { categories: [], error: error.message },
      { status: 500 }
    );
  }
}