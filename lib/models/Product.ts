import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IProduct extends Document {
  title: string;
  description?: string;
  price: number;
  oldPrice?: number;
  discount?: string;
  images: string[];
  category: string; // ✅ changed from ObjectId to string
  brand?: string;
  stock: number;
  rating: number;
  numReviews: number;
  colors?: string[];
  sizes?: string[];
  isFeatured?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    title:       { type: String, required: true, trim: true },
    description: { type: String },
    price:       { type: Number, required: true },
    oldPrice:    { type: Number },
    discount:    { type: String },
    images:      [{ type: String, required: true }],

    category: {
      type: String,      // ✅ was Schema.Types.ObjectId
      ref: "Category",
      required: true,
    },

    brand:      { type: String },
    stock:      { type: Number, required: true, default: 0 },
    rating:     { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
    colors:     [{ type: String }],
    sizes:      [{ type: String }],
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Product = models.Product || model<IProduct>("Product", ProductSchema);
export default Product;