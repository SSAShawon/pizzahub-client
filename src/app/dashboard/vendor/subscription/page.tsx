"use client";

import { useEffect, useState } from "react";
import {
  Store,
  Check,
  Crown,
  Sparkles,
  Infinity,
  LoaderCircle,
  AlertCircle,
  CalendarDays,
  ArrowUpRight,
  ShieldCheck,
  TrendingUp,
  Zap,
  Receipt,
  XCircle,
} from "lucide-react";

import VendorSidebar from "@/components/dashboard/VendorSidebar";
import { messageFromError, notify } from "@/lib/toast";

type Subscription = {
  plan: string;
  isPremium: boolean;
  expiresAt: string | null;
  activeItems: number;
  freePlanLimit: number;
};

type PaymentTransaction = {
  _id: string;
  amount: number;
  currency: string;
  status: string;
  paymentMethod: string;
  stripeSessionId: string;
  createdAt: string;
};

const premiumFeatures = [
  "Unlimited active menu items",
  "Priority restaurant visibility",
  "Advanced order analytics",
  "Premium restaurant badge",
  "More room to grow your menu",
  "Premium subscription management",
];

const freeFeatures = [
  "Up to 3 active menu items",
  "Standard restaurant visibility",
  "Basic order management",
  "Standard restaurant listing",
];

export default function VendorSubscriptionPage() {
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [transactions, setTransactions] = useState<PaymentTransaction[]>([]);

  const [loading, setLoading] = useState(true);
  const [upgrading, setUpgrading] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [error, setError] = useState("");

  const fetchSubscriptionAndTransactions = async () => {
    try {
      setLoading(true);
      setError("");

      const [menuRes, txRes] = await Promise.all([
        fetch("/api/menu", {
          credentials: "include",
          cache: "no-store",
        }),
        fetch("/api/payment/transactions", {
          credentials: "include",
          cache: "no-store",
        }),
      ]);

      const menuData = await menuRes.json();
      if (!menuRes.ok) {
        throw new Error(
          menuData.message || "Failed to load subscription information."
        );
      }

      if (!menuData.subscription) {
        throw new Error("Subscription information was not found.");
      }

      setSubscription(menuData.subscription);

      if (txRes.ok) {
        const txData = await txRes.json();
        if (txData.transactions) {
          setTransactions(txData.transactions);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscriptionAndTransactions();
  }, []);

  const handleUpgrade = async () => {
    try {
      setUpgrading(true);

      const response = await fetch("/api/payment/create-checkout-session", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success || !data.url) {
        throw new Error(data.message || "Unable to initiate Stripe checkout.");
      }

      // Redirect vendor to Stripe Checkout page
      window.location.href = data.url;
    } catch (err) {
      console.error("Upgrade Checkout Error:", err);
      notify.error(
        messageFromError(err, "Failed to start checkout. Please try again.")
      );
      setUpgrading(false);
    }
  };

  const handleCancelSubscription = async () => {
    try {
      setCancelling(true);

      const response = await fetch("/api/payment/cancel-subscription", {
        method: "POST",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to cancel subscription.");
      }

      notify.success("Your Premium subscription has been cancelled.");
      setShowCancelConfirm(false);
      await fetchSubscriptionAndTransactions();
    } catch (err) {
      notify.error(
        messageFromError(err, "Failed to cancel subscription. Please try again.")
      );
    } finally {
      setCancelling(false);
    }
  };

  const isPremium = subscription?.isPremium ?? false;
  const activeItems = subscription?.activeItems ?? 0;
  const freePlanLimit = subscription?.freePlanLimit ?? 3;

  const usagePercentage =
    freePlanLimit > 0 ? Math.min((activeItems / freePlanLimit) * 100, 100) : 0;

  const expiryDate = subscription?.expiresAt
    ? new Date(subscription.expiresAt).toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  return (
    <div className="min-h-screen bg-[#F7F5EF] text-[#24352C]">
      <div className="flex min-h-screen max-w-[1600px] flex-col lg:flex-row">
        <VendorSidebar />

        {/* Main Content */}
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-10">
          {/* Header */}
          <div className="mb-8">
            <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-[#71866B]">
              Account & Billing
            </p>

            <h1 className="text-2xl font-bold tracking-tight text-[#172B25] sm:text-3xl">
              Subscription Plans
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#706F63]">
              Choose the right plan for your restaurant and unlock more
              opportunities to grow your business.
            </p>
          </div>

          {/* Loading State */}
          {loading ? (
            <div className="flex min-h-[350px] flex-col items-center justify-center gap-3">
              <LoaderCircle size={30} className="animate-spin text-[#42634D]" />
              <p className="text-sm text-[#706F63]">
                Loading subscription details...
              </p>
            </div>
          ) : error ? (
            <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
              <AlertCircle size={20} className="mt-0.5 shrink-0" />
              <p>{error}</p>
            </div>
          ) : subscription ? (
            <div className="mx-auto max-w-6xl space-y-8">
              {/* Current Plan */}
              <section className="rounded-2xl border border-[#DED8C9] bg-[#FBF8F1] p-5 shadow-sm sm:p-7">
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                        isPremium
                          ? "bg-[#C69B62]/15 text-[#A77A42]"
                          : "bg-[#42634D]/10 text-[#42634D]"
                      }`}
                    >
                      {isPremium ? <Crown size={27} /> : <Store size={27} />}
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-lg font-bold text-[#172B25]">
                          {isPremium ? "Premium Plan" : "Free Plan"}
                        </h2>

                        <span
                          className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                            isPremium
                              ? "bg-[#C69B62]/15 text-[#956C34]"
                              : "bg-[#42634D]/10 text-[#42634D]"
                          }`}
                        >
                          {isPremium ? "Premium Member" : "Active"}
                        </span>
                      </div>

                      <p className="mt-1 text-sm text-[#706F63]">
                        {isPremium
                          ? "Enjoy your premium restaurant benefits with unlimited active pizzas."
                          : "You are currently using the free subscription (up to 3 active pizzas)."}
                      </p>
                    </div>
                  </div>

                  {isPremium && expiryDate && (
                    <div className="flex flex-col items-start gap-2 sm:items-end">
                      <div className="rounded-xl border border-[#DED8C9] bg-white/60 px-4 py-3">
                        <p className="text-xs text-[#999487]">
                          Subscription Valid Until
                        </p>

                        <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-[#29483A]">
                          <CalendarDays size={16} />
                          {expiryDate}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setShowCancelConfirm(true)}
                        className="text-xs text-[#999487] underline transition hover:text-red-600"
                      >
                        Cancel subscription
                      </button>
                    </div>
                  )}
                </div>

                {/* Usage */}
                {!isPremium && (
                  <div className="mt-7 border-t border-[#DED8C9] pt-6">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-[#29483A]">
                          Active Menu Item Usage
                        </p>
                        <p className="mt-1 text-xs text-[#706F63]">
                          Your Free Plan allows up to {freePlanLimit} active
                          items visible to customers.
                        </p>
                      </div>

                      <p className="text-sm font-bold tabular-nums text-[#29483A]">
                        {activeItems} / {freePlanLimit}
                      </p>
                    </div>

                    <div className="h-2.5 overflow-hidden rounded-full bg-[#E8E2D5]">
                      <div
                        className={`h-full rounded-full transition-all ${
                          activeItems >= freePlanLimit
                            ? "bg-amber-600"
                            : "bg-[#42634D]"
                        }`}
                        style={{ width: `${usagePercentage}%` }}
                      />
                    </div>

                    {activeItems >= freePlanLimit && (
                      <p className="mt-2.5 text-xs font-semibold text-amber-800">
                        You have reached your Free Plan limit. Upgrade to Premium
                        to publish more pizzas!
                      </p>
                    )}
                  </div>
                )}
              </section>

              {/* Cancel Confirmation Modal / Banner */}
              {showCancelConfirm && (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-[#882218]">
                  <h3 className="font-bold text-red-900">
                    Are you sure you want to cancel your Premium subscription?
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-red-700">
                    Cancelling your subscription will downgrade your restaurant to the Free
                    Plan (max 3 active pizzas).
                  </p>
                  <div className="mt-4 flex gap-3">
                    <button
                      type="button"
                      disabled={cancelling}
                      onClick={handleCancelSubscription}
                      className="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-700 disabled:opacity-50"
                    >
                      {cancelling ? "Cancelling..." : "Yes, Cancel Subscription"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCancelConfirm(false)}
                      className="rounded-xl border border-red-300 bg-white px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                    >
                      Keep Subscription
                    </button>
                  </div>
                </div>
              )}

              {/* Plans Comparison */}
              <div className="grid gap-6 md:grid-cols-2">
                {/* Free Plan */}
                <div className="flex flex-col justify-between rounded-2xl border border-[#DED8C9] bg-[#FBF8F1] p-6 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#42634D]/10 text-[#42634D]">
                        <Store size={22} />
                      </div>

                      <span className="rounded-full bg-[#EAE5D7] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#57564B]">
                        Free
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-[#172B25]">
                      Free Plan
                    </h3>

                    <p className="mt-2 text-sm text-[#706F63]">
                      Standard plan for getting started on PizzaHub.
                    </p>

                    <div className="my-6 flex items-baseline gap-1">
                      <span className="text-4xl font-bold tracking-tight text-[#172B25]">
                        $0
                      </span>
                      <span className="text-sm text-[#706F63]">/ forever</span>
                    </div>

                    <div className="mb-6 h-px bg-[#DED8C9]" />

                    <p className="mb-4 text-xs font-bold uppercase tracking-wider text-[#71866B]">
                      What's Included
                    </p>

                    <ul className="space-y-4">
                      {freeFeatures.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm text-[#57564B]"
                        >
                          <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#42634D]/10 text-[#42634D]">
                            <Check size={12} />
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <div className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#DED8C9] bg-white px-5 py-3.5 text-sm font-semibold text-[#172B25]">
                      {isPremium ? "Free Plan" : "Your Current Plan"}
                      {!isPremium && <Check size={17} />}
                    </div>
                  </div>
                </div>

                {/* Premium Plan */}
                <div className="relative flex flex-col overflow-hidden rounded-2xl border border-[#42634D] bg-[#172B25] p-6 text-white shadow-xl sm:p-8">
                  {/* Decorative Background */}
                  <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#C69B62]/10 blur-3xl" />

                  <div className="relative flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C69B62]/15 text-[#D6B47C]">
                      <Crown size={23} />
                    </div>

                    <span className="rounded-full bg-[#C69B62] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#172B25]">
                      Best Value
                    </span>
                  </div>

                  <h3 className="relative mt-6 text-xl font-bold">Premium</h3>

                  <p className="relative mt-2 text-sm text-white/60">
                    More freedom, unlimited menu items, more growth.
                  </p>

                  <div className="relative my-6 flex items-baseline gap-1">
                    <span className="text-4xl font-bold tracking-tight">
                      $10
                    </span>
                    <span className="text-sm text-white/55">/ month</span>
                  </div>

                  <div className="relative mb-6 h-px bg-white/15" />

                  <p className="relative mb-4 text-xs font-bold uppercase tracking-wider text-[#C69B62]">
                    Everything in Free, plus
                  </p>

                  <ul className="relative flex-1 space-y-4">
                    {premiumFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-white/80"
                      >
                        <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#C69B62]/20 text-[#D6B47C]">
                          <Check size={12} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="relative mt-8">
                    {isPremium ? (
                      <div className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C69B62]/15 px-5 py-3.5 text-sm font-semibold text-[#E5C996]">
                        <ShieldCheck size={18} />
                        Active Premium Plan
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={handleUpgrade}
                        disabled={upgrading}
                        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C69B62] px-5 py-3.5 text-sm font-bold text-[#172B25] shadow-lg transition hover:bg-[#d4a86f] disabled:cursor-wait disabled:opacity-75"
                      >
                        {upgrading ? (
                          <>
                            <LoaderCircle size={18} className="animate-spin" />
                            Connecting to Stripe...
                          </>
                        ) : (
                          <>
                            <Sparkles size={17} />
                            Upgrade to Premium
                            <ArrowUpRight size={17} />
                          </>
                        )}
                      </button>
                    )}

                    <p className="mt-3 text-center text-[11px] text-white/45">
                      {isPremium
                        ? "Thank you for being a Premium partner."
                        : "Powered by Stripe Checkout. Secure, instant upgrade."}
                    </p>
                  </div>
                </div>
              </div>

              {/* Transactions History Section */}
              {transactions.length > 0 && (
                <section className="rounded-2xl border border-[#DED8C9] bg-[#FBF8F1] p-6 sm:p-8">
                  <div className="mb-4 flex items-center gap-2">
                    <Receipt size={20} className="text-[#42634D]" />
                    <h2 className="text-lg font-bold text-[#172B25]">
                      Payment & Subscription History
                    </h2>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="border-b border-[#DED8C9] text-[#71866B]">
                        <tr>
                          <th className="pb-3 font-semibold">Date</th>
                          <th className="pb-3 font-semibold">Plan</th>
                          <th className="pb-3 font-semibold">Amount</th>
                          <th className="pb-3 font-semibold">Status</th>
                          <th className="pb-3 font-semibold">Reference</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EAE5D7] text-[#24352C]">
                        {transactions.map((tx) => (
                          <tr key={tx._id}>
                            <td className="py-3">
                              {new Date(tx.createdAt).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              })}
                            </td>
                            <td className="py-3 font-medium">Premium (Monthly)</td>
                            <td className="py-3 font-bold">
                              ${Number(tx.amount).toFixed(2)}{" "}
                              {tx.currency.toUpperCase()}
                            </td>
                            <td className="py-3">
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                                <Check size={11} /> {tx.status}
                              </span>
                            </td>
                            <td className="py-3 font-mono text-[11px] text-[#706F63]">
                              {tx.stripeSessionId
                                ? `${tx.stripeSessionId.slice(0, 16)}...`
                                : tx._id}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {/* Benefits Section */}
              <section className="rounded-2xl border border-[#DED8C9] bg-[#FBF8F1] p-6 sm:p-8">
                <div className="mb-6">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-[#71866B]">
                    Why Go Premium?
                  </p>

                  <h2 className="text-xl font-bold text-[#172B25]">
                    Built for Growing Restaurants
                  </h2>

                  <p className="mt-2 text-sm text-[#706F63]">
                    Give your restaurant more room to grow with premium tools
                    and benefits.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="rounded-xl bg-[#F2EBDD] p-5">
                    <Infinity size={23} className="text-[#42634D]" />
                    <h3 className="mt-3 text-sm font-bold text-[#29483A]">
                      Unlimited Menu
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-[#706F63]">
                      Add as many active menu items as your restaurant needs.
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F2EBDD] p-5">
                    <TrendingUp size={23} className="text-[#42634D]" />
                    <h3 className="mt-3 text-sm font-bold text-[#29483A]">
                      Better Visibility
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-[#706F63]">
                      Get priority visibility to help more customers discover
                      your restaurant.
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F2EBDD] p-5">
                    <Zap size={23} className="text-[#42634D]" />
                    <h3 className="mt-3 text-sm font-bold text-[#29483A]">
                      Advanced Insights
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-[#706F63]">
                      Understand your restaurant's order performance with
                      advanced analytics.
                    </p>
                  </div>
                </div>
              </section>

              {/* Footer Note */}
              <div className="flex items-start gap-3 rounded-xl border border-[#DED8C9] bg-[#FBF8F1] p-4">
                <ShieldCheck
                  size={19}
                  className="mt-0.5 shrink-0 text-[#71866B]"
                />

                <p className="text-xs leading-5 text-[#706F63]">
                  Your subscription status and menu limits are verified by
                  PizzaHub's secure server. Billing is processed safely via
                  Stripe Checkout.
                </p>
              </div>
            </div>
          ) : null}
        </main>
      </div>
    </div>
  );
}
