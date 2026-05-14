import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    paymentIntentId: String,
    amount: Number,
    currency: String,
    status: String,
    items: Array,
    userEmail: String,
  },
  { timestamps: true }
);

export default mongoose.models.Order ||
  mongoose.model("Order", orderSchema);