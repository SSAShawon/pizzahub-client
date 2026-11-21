"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle2,
  Crown,
  LoaderCircle,
  AlertCircle,
  ArrowRight,
  Pizza,
  Store,
  ShieldCheck,
  CalendarDays,
  Sparkles,
} from "lucide-react";

type VerificationData = {
  verified: boolean;
  status: string;
  paymentStatus: string;
  plan: string;
  amount: number;
  currency: string;
  expiresAt?: string;
  transaction?: {
    _id: string;
    stripeSessionId: string;
    amount: number;
    currency: string;
    status: string;
    createdAt: string;
  };
};

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const sessionId = searchParams.get("session_id");

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<VerificationData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionId) {
      setError("No session ID found. Cannot verify payment.");
      setLoading(false);
      return;
    }

    const verifyPayment = async () => {
      try {
        setLoading(true);
        setError(null);

        // Security: Backend verifies with Stripe API and activates subscription
        const res = await fetch(
          `/api/payment/session-status?session_id=${encodeURIComponent(sessionId)}`,
          {
            method: "GET",
            credentials: "include",
            cache: "no-store",
          }
        );

        const result = await res.json();

        if (!res.ok || !result.success) {
          throw new Error(result.message || "Failed to verify payment session.");
        }

        if (result.verified && result.paymentStatus === "paid") {
          setData(result);
        } else {
          setError(
            result.message ||
              "Payment has not been completed or verified yet. Please check again shortly."
          );
        }
      } catch (err) {
        console.error("Payment Verification Error:", err);
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while verifying your payment."
        );
      } finally {
        setLoading(false);
      }
    };

    verifyPayment();
  }, [sessionId]);

  const formattedExpiry = data?.expiresAt
    ? new Date(data.expiresAt).toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  return (
    <div className="flex min-h-[85vh] items-center justify-center bg-[#F2EBDD] px-4 py-12 text-[#24352C]">
      <div className="w-full max-w-xl rounded-3xl border border-[#DED8C9] bg-[#FBF8F1] p-6 shadow-xl sm:p-10">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#42634D]/10 text-[#42634D]">
              <LoaderCircle size={40} className="animate-spin" />
            </div>
            <h1 className="text-xl font-bold text-[#172B25] sm:text-2xl">
              Verifying Your Payment
            </h1>
            <p className="mt-2 text-sm text-[#706F63]">
              Communicating securely with Stripe and PizzaHub servers...
            </p>
          </div>
        ) : error ? (
          <div className="text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-100 text-red-600">
              <AlertCircle size={36} />
            </div>
            <h1 className="text-2xl font-bold text-[#172B25]">
              Verification Notice
            </h1>
            <p className="mt-3 text-sm leading-6 text-[#706F63]">{error}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                onClick={() => window.location.reload()}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#42634D] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#29483A]"
              >
                Retry Verification
              </button>
              <Link
                href="/dashboard/vendor/subscription"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DED8C9] bg-white px-6 py-3 text-sm font-semibold text-[#172B25] transition hover:bg-[#F2EBDD]"
              >
                Back to Subscription
              </Link>
            </div>
          </div>
        ) : data ? (
          <div className="text-center">
            {/* Header Badge */}
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#C69B62]/20 text-[#A77A42] ring-8 ring-[#C69B62]/10">
              <Crown size={40} />
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold text-emerald-800">
              <CheckCircle2 size={14} />
              Payment Confirmed & Verified
            </div>

            <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#172B25] sm:text-3xl">
              Welcome to Premium!
            </h1>

            <p className="mt-2 text-sm text-[#706F63]">
              Your payment has been securely confirmed. Your restaurant now has
              unlimited active pizza items and premium privileges.
            </p>

            {/* Receipt / Details Card */}
            <div className="mt-8 rounded-2xl border border-[#DED8C9] bg-[#F2EBDD] p-5 text-left text-xs sm:p-6 sm:text-sm">
              <h2 className="mb-4 flex items-center justify-between font-bold text-[#172B25]">
                <span>Subscription Details</span>
                <span className="flex items-center gap-1 rounded-full bg-[#C69B62] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#172B25]">
                  <Sparkles size={12} /> Premium
                </span>
              </h2>

              <div className="space-y-3 text-[#5F5D54]">
                <div className="flex justify-between">
                  <span>Plan</span>
                  <span className="font-semibold text-[#172B25]">
                    PizzaHub Vendor Premium
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Amount Paid</span>
                  <span className="font-bold text-[#172B25]">
                    ${Number(data.amount).toFixed(2)}{" "}
                    {data.currency.toUpperCase()}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Payment Gateway</span>
                  <span className="font-medium text-[#172B25]">Stripe Checkout</span>
                </div>

                {formattedExpiry && (
                  <div className="flex justify-between">
                    <span className="flex items-center gap-1">
                      <CalendarDays size={14} className="text-[#71866B]" />
                      Valid Until
                    </span>
                    <span className="font-semibold text-[#42634D]">
                      {formattedExpiry}
                    </span>
                  </div>
                )}

                <div className="flex justify-between pt-2 border-t border-[#DED8C9]">
                  <span>Active Menu Item Limit</span>
                  <span className="font-bold text-[#42634D]">
                    Unlimited Items
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/dashboard/vendor/menu"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#172B25] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#29483A]"
              >
                <Pizza size={18} />
                Manage Menu Items
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/dashboard/vendor"
                className="flex items-center justify-center gap-2 rounded-xl border border-[#DED8C9] bg-white px-6 py-3.5 text-sm font-semibold text-[#172B25] transition hover:bg-[#F2EBDD]"
              >
                <Store size={18} />
                Vendor Dashboard
              </Link>
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#8A887C]">
              <ShieldCheck size={16} className="text-[#71866B]" />
              Transaction recorded securely in PizzaHub records.
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[85vh] items-center justify-center bg-[#F2EBDD]">
          <LoaderCircle size={36} className="animate-spin text-[#42634D]" />
        </div>
      }
    >
      <PaymentSuccessContent />
    </Suspense>
  );
}
