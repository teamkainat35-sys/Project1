




"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";

// ✅ SAFE: Publishable key is allowed in frontend code
const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

// ================================================================
// STRIPE CARD FORM COMPONENT
// ================================================================
const StripeCardForm = ({
  subtotal,
  onSuccess,
}: {
  subtotal: number;
  onSuccess: () => void;
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cardholderName, setCardholderName] = useState("");

  const elementStyle = {
    style: {
      base: {
        fontSize: "14px",
        color: "#111",
        fontFamily: "inherit",
        "::placeholder": { color: "#aaa" },
      },
      invalid: { color: "#ef4444" },
    },
  };

  const handlePay = async () => {
    if (!stripe || !elements) return;

    if (!cardholderName.trim()) {
      setError("Please enter the cardholder name.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // STEP 1: Call backend to create a PaymentIntent and get clientSecret
      const res = await fetch("/api/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: subtotal }),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        setError(data.error || "Failed to initiate payment.");
        setLoading(false);
        return;
      }

      const { clientSecret } = data;

      // STEP 2: Confirm card payment with Stripe using the clientSecret
      const cardNumber = elements.getElement(CardNumberElement);
      if (!cardNumber) {
        setError("Card element not found.");
        setLoading(false);
        return;
      }

      const { error: stripeError, paymentIntent } =
        await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: cardNumber,
            billing_details: { name: cardholderName },
          },
        });

      if (stripeError) {
        setError(stripeError.message || "Payment failed. Please try again.");
      } else if (paymentIntent?.status === "succeeded") {
        onSuccess();
      } else {
        setError("Payment was not completed. Please try again.");
      }
    } catch (err: any) {
      setError("Something went wrong. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="space-y-4">
      {/* Cardholder Name */}
      <div>
        <label className="block text-xs text-gray-500 mb-1 font-medium">
          Cardholder Name
        </label>
        <input
          type="text"
          placeholder="John Doe"
          value={cardholderName}
          onChange={(e) => setCardholderName(e.target.value)}
          className="border border-gray-300 px-4 py-2 w-full text-sm rounded focus:outline-none focus:border-red-400 text-black"
        />
      </div>

      {/* Card Number */}
      <div>
        <label className="block text-xs text-gray-500 mb-1 font-medium">
          Card Number
        </label>
        <div className="border border-gray-300 px-4 py-3 rounded focus-within:border-red-400 bg-white">
          <CardNumberElement options={elementStyle} />
        </div>
      </div>

      {/* Expiry & CVC */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-gray-500 mb-1 font-medium">
            Expiry Date
          </label>
          <div className="border border-gray-300 px-4 py-3 rounded focus-within:border-red-400 bg-white">
            <CardExpiryElement options={elementStyle} />
          </div>
        </div>
        <div>
          <label className="block text-xs text-gray-500 mb-1 font-medium">
            CVV
          </label>
          <div className="border border-gray-300 px-4 py-3 rounded focus-within:border-red-400 bg-white">
            <CardCvcElement options={elementStyle} />
          </div>
        </div>
      </div>

      {/* Accepted Cards */}
      <p className="text-xs text-gray-400 flex items-center gap-2">
        <span>We accept:</span>
        <span className="font-semibold text-gray-600">Visa</span>
        <span className="font-semibold text-gray-600">Mastercard</span>
        <span className="font-semibold text-gray-600">Amex</span>
      </p>

      {/* Error Message */}
      {error && (
        <p className="text-red-500 text-xs bg-red-50 border border-red-200 rounded px-3 py-2">
          ⚠️ {error}
        </p>
      )}

      {/* Pay Button */}
      <button
        onClick={handlePay}
        disabled={loading || !stripe}
        className="w-full bg-red-500 hover:bg-red-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 text-sm rounded font-medium transition-colors"
      >
        {loading ? "Processing Payment..." : `Pay $${subtotal}`}
      </button>

      <p className="text-xs text-gray-400 text-center">
        🔒 Payments are encrypted and secured by Stripe
      </p>
    </div>
  );
};

// ================================================================
// MAIN CART PAGE
// ================================================================
const CartPage = () => {
  const router = useRouter();

  const [cart, setCart] = useState<any[]>([]);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"card" | "paypal" | "cod">("card");
  const [orderPlaced, setOrderPlaced] = useState(false);

  // ── Load Cart ──────────────────────────────────────────────────
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    const cartWithQty = storedCart.map((item: any) => ({
      ...item,
      qty: item.qty || 1,
    }));
    setCart(cartWithQty);
  }, []);

  // ── Remove Item ────────────────────────────────────────────────
  const removeItem = (id: number) => {
    setCart((prev) => {
      const updated = prev.filter((item) => Number(item.id) !== Number(id));
      localStorage.setItem("cart", JSON.stringify(updated));
      return updated;
    });
  };

  // ── Update Qty ─────────────────────────────────────────────────
  const updateQty = (id: number, qty: number) => {
    setCart((prev) => {
      const updated = prev.map((item) =>
        Number(item.id) === Number(id) ? { ...item, qty } : item
      );
      localStorage.setItem("cart", JSON.stringify(updated));
      return updated;
    });
  };

  // ── Totals ─────────────────────────────────────────────────────
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  // ── Payment Success ────────────────────────────────────────────
  const handlePaymentSuccess = () => {
    setOrderPlaced(true);
    localStorage.removeItem("cart");
    setCart([]);
  };

  // ── Open Payment Section ───────────────────────────────────────
  const openPaymentSection = () => {
    setShowLoginPrompt(false);
    setShowPayment(true);
    setTimeout(() => {
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    }, 100);
  };

  return (
    <>
      {/* ── Order Success Modal ──────────────────────────────────── */}
      {orderPlaced && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 shadow-xl max-w-sm w-full text-center text-black">
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="text-xl font-semibold mb-2">Order Placed!</h3>
            <p className="text-gray-600 mb-6">
              Thank you for your purchase. Your order is being processed.
            </p>
            <button
              onClick={() => {
                setOrderPlaced(false);
                setShowPayment(false);
                router.push("/");
              }}
              className="bg-red-500 hover:bg-red-600 text-white py-3 px-6 rounded w-full"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}

      {/* ── Cart Section ─────────────────────────────────────────── */}
      <section className="w-full min-h-screen bg-[#F5F5F5] py-10">
        <div className="max-w-[1170px] mx-auto px-4">

          {/* Breadcrumb */}
          <p className="text-sm text-gray-500 mb-8">
            Home / <span className="text-black">Cart</span>
          </p>

          {/* Table Header */}
          <div className="grid grid-cols-4 bg-white p-5 rounded shadow-sm text-sm font-medium mb-6 text-black">
            <p>Product</p>
            <p>Price</p>
            <p>Quantity</p>
            <p className="text-right">Subtotal</p>
          </div>

          {/* Cart Items */}
          <div className="space-y-5 text-black">
            {cart.length === 0 ? (
              <p className="text-gray-500 text-sm">Your cart is empty.</p>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-4 items-center bg-white p-5 rounded shadow-sm"
                >
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="w-5 h-5 flex items-center justify-center bg-red-500 text-white text-xs rounded-full flex-shrink-0"
                    >
                      ×
                    </button>
                    <div className="w-[60px] h-[60px] relative flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-contain"
                      />
                    </div>
                    <span className="text-sm">{item.title}</span>
                  </div>

                  <p className="text-sm">${item.price}</p>

                  <select
                    value={item.qty}
                    onChange={(e) => updateQty(item.id, Number(e.target.value))}
                    className="border border-gray-300 px-2 py-1 w-[70px] text-sm rounded"
                  >
                    {[1, 2, 3, 4].map((q) => (
                      <option key={q} value={q}>
                        {q.toString().padStart(2, "0")}
                      </option>
                    ))}
                  </select>

                  <p className="text-sm text-right">${item.price * item.qty}</p>
                </div>
              ))
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between mt-8">
            <button
              onClick={() => router.push("/")}
              className="border border-gray-300 px-6 py-2 text-sm rounded hover:bg-gray-100 text-black"
            >
              Return To Shop
            </button>
            <button
              onClick={() => localStorage.setItem("cart", JSON.stringify(cart))}
              className="border border-gray-300 px-6 py-2 text-sm rounded hover:bg-gray-100 text-black"
            >
              Update Cart
            </button>
          </div>

          {/* Coupon + Cart Total */}
          <div className="grid md:grid-cols-2 gap-10 mt-12 items-start">
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Coupon Code"
                className="border border-gray-300 px-4 py-2 w-full text-sm rounded text-black"
              />
              <button className="bg-red-500 text-white px-6 py-2 text-sm rounded hover:bg-red-600">
                Apply Coupon
              </button>
            </div>

            <div className="bg-white border border-gray-300 p-6 rounded w-full max-w-[400px] ml-auto text-black">
              <h3 className="text-lg font-semibold mb-5">Cart Total</h3>
              <div className="flex justify-between text-sm mb-3">
                <span>Subtotal:</span>
                <span>${subtotal}</span>
              </div>
              <div className="flex justify-between text-sm mb-3">
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              <hr className="my-4" />
              <div className="flex justify-between text-sm font-medium mb-6">
                <span>Total:</span>
                <span>${subtotal}</span>
              </div>
              <button
                onClick={() => openPaymentSection()}
                disabled={cart.length === 0}
                className="w-full bg-red-500 text-white py-3 text-sm rounded hover:bg-red-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>

          {/* ── Payment Section ────────────────────────────────────── */}
          {showPayment && (
            <div className="mt-12 bg-white border border-gray-300 rounded p-6 text-black">
              <h3 className="text-lg font-semibold mb-6">Payment Method</h3>

              {/* Method Tabs */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                {(
                  [
                    { id: "card", label: "💳 Credit / Debit Card" },
                    { id: "paypal", label: "🅿️ PayPal" },
                    { id: "cod", label: "💵 Cash on Delivery" },
                  ] as const
                ).map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => setPaymentMethod(id)}
                    className={`flex-1 flex items-center gap-3 border rounded p-4 transition-all ${paymentMethod === id
                        ? "border-red-500 bg-red-50"
                        : "border-gray-300 hover:border-gray-400"
                      }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${paymentMethod === id ? "border-red-500" : "border-gray-400"
                        }`}
                    >
                      {paymentMethod === id && (
                        <div className="w-2 h-2 bg-red-500 rounded-full" />
                      )}
                    </div>
                    <span className="text-sm font-medium">{label}</span>
                  </button>
                ))}
              </div>

              {/* Stripe Card Form */}
              {paymentMethod === "card" && (
                <Elements stripe={stripePromise}>
                  <StripeCardForm
                    subtotal={subtotal}
                    onSuccess={handlePaymentSuccess}
                  />
                </Elements>
              )}

              {/* PayPal */}
              {paymentMethod === "paypal" && (
                <div className="space-y-4">
                  <div className="bg-blue-50 border border-blue-200 rounded p-5 text-sm text-blue-800">
                    <p className="font-medium mb-1">You will be redirected to PayPal</p>
                    <p className="text-xs text-blue-600">
                      After clicking the button below, you'll be taken to PayPal
                      to complete your payment securely.
                    </p>
                  </div>
                  <div className="border-t border-gray-200 pt-4 flex justify-between text-sm font-semibold">
                    <span>Total</span>
                    <span>${subtotal}</span>
                  </div>
                  <button className="w-full bg-[#0070ba] hover:bg-[#005ea6] text-white py-3 text-sm rounded font-medium transition-colors">
                    Pay with PayPal — ${subtotal}
                  </button>
                </div>
              )}

              {/* Cash on Delivery */}
              {paymentMethod === "cod" && (
                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded p-5 text-sm text-green-800">
                    <p className="font-medium mb-1">Pay when your order arrives</p>
                    <p className="text-xs text-green-600">
                      Cash on Delivery is available for your area. Please have
                      the exact amount ready upon delivery.
                    </p>
                  </div>
                  <div className="border-t border-gray-200 pt-4 flex justify-between text-sm font-semibold">
                    <span>Total</span>
                    <span>${subtotal}</span>
                  </div>
                  <button
                    onClick={handlePaymentSuccess}
                    disabled={cart.length === 0}
                    className="w-full bg-red-500 hover:bg-red-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 text-sm rounded font-medium transition-colors"
                  >
                    Place Order — ${subtotal}
                  </button>
                </div>
              )}
            </div>
          )}

        </div>
      </section>
    </>
  );
};

export default CartPage;