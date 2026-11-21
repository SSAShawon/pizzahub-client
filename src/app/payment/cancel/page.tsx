"use client";

import Link from "next/link";
import {
  XCircle,
  ArrowLeft,
  RotateCcw,
  Sparkles,
  ShieldAlert,
} from "lucide-react";

export default function PaymentCancelPage() {
  return (
    <div className="flex min-h-[85vh] items-center justify-center bg-[#F2EBDD] px-4 py-12 text-[#24352C]">
      <div className="w-full max-w-lg rounded-3xl border border-[#DED8C9] bg-[#FBF8F1] p-6 text-center shadow-xl sm:p-10">
        {/* Cancel Icon */}
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 ring-8 ring-amber-50">
          <XCircle size={44} />
        </div>

        <span className="rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold text-amber-800">
          Payment Cancelled
        </span>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#172B25] sm:text-3xl">
          Upgrade Not Completed
        </h1>

        <p className="mt-3 text-sm leading-6 text-[#706F63]">
          You cancelled the checkout process. No charges were made to your account.
          Your restaurant remains on the <strong>Free Plan</strong> (up to 3 active menu items).
        </p>

        {/* Info card */}
        <div className="my-6 rounded-2xl border border-[#DED8C9] bg-[#F2EBDD] p-5 text-left text-xs text-[#5F5D54]">
          <div className="flex items-start gap-3">
            <ShieldAlert size={18} className="mt-0.5 shrink-0 text-amber-700" />
            <div>
              <p className="font-bold text-[#172B25]">
                Free Plan Limitation
              </p>
              <p className="mt-1 leading-5">
                You can keep up to 3 active menu items visible to customers. To publish
                more pizzas, you can upgrade to Premium at any time.
              </p>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/dashboard/vendor/subscription"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#C69B62] px-6 py-3.5 text-sm font-bold text-[#172B25] shadow-md transition hover:bg-[#b58c54]"
          >
            <RotateCcw size={17} />
            Try Upgrading Again
          </Link>

          <Link
            href="/dashboard/vendor"
            className="flex items-center justify-center gap-2 rounded-xl border border-[#DED8C9] bg-white px-6 py-3.5 text-sm font-semibold text-[#172B25] transition hover:bg-[#F2EBDD]"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>
        </div>

        <p className="mt-6 text-xs text-[#8A887C]">
          Have questions regarding billing? Contact PizzaHub support.
        </p>
      </div>
    </div>
  );
}
