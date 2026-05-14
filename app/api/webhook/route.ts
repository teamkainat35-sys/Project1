import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { headers } from "next/headers";
import { connectDB } from "@/lib/mongodb";
import Order from "@/lib/models/order";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-04-22.dahlia",
});

export async function POST(req: NextRequest) {
  const body = await req.text(); // ⚠️ MUST be raw text
  const sig = (await headers()).get("stripe-signature") as string;

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }

  // ✅ HANDLE SUCCESSFUL PAYMENT
  if (event.type === "payment_intent.succeeded") {
    const paymentIntent = event.data.object as Stripe.PaymentIntent;

    await connectDB();

    const cart = JSON.parse(paymentIntent.metadata.cart || "[]");

    await Order.create({
      paymentIntentId: paymentIntent.id,
      amount: paymentIntent.amount / 100,
      currency: paymentIntent.currency,
      status: paymentIntent.status,
      items: cart,
      userEmail: paymentIntent.metadata.email,
    });

    console.log("✅ Order saved in DB");
  }

  return NextResponse.json({ received: true });
}


