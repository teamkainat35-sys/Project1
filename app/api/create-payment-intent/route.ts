
 
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
 
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-04-22.dahlia",
});
 
export async function POST(req: NextRequest) {
  try {
    const { amount } = await req.json();
 
    if (!amount || amount <= 0) {
      return NextResponse.json({ error: "Invalid amount." }, { status: 400 });
    }
 
    // Stripe requires amount in the smallest currency unit (cents for USD)
    // e.g. $29.99 → 2999
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: "usd",
      automatic_payment_methods: { enabled: true },
    });
 
    // Only send the clientSecret back — never the full PaymentIntent object
    return NextResponse.json({ clientSecret: paymentIntent.client_secret });
  } catch (error: any) {
    console.error("[Stripe Error]", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}