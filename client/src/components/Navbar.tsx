"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/contexts/CartContext";
import {
  ONLINE_ORDERING_ENABLED,
  SEASONALLY_CLOSED,
  SEASONAL_REOPEN_TEXT,
} from "@shared/const";
import { CartDrawer } from "./CartDrawer";
import { ShoppingBag, MapPin, Clock, Sparkles, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { trpc } from "@/lib/trpc";

export function Navbar() {
  const [cartOpen, setCartOpen] = useState(false);
  const { totalItems, totalCents } = useCart();
  const router = useRouter();
  const { isAdmin } = useAuth();
  const utils = trpc.useUtils();
  const logoutMutation = trpc.auth.logout.useMutation({
    onSuccess: () => {
      utils.auth.me.invalidate();
      router.push("/");
    },
  });

  return (
    <>
      <nav className="sticky top-0 z-50 border-b glass">
        <div className="container">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2 group" aria-label="Go to homepage">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-xl font-black flex-shrink-0"
                style={{
                  background: "linear-gradient(135deg, oklch(0.58 0.24 30) 0%, oklch(0.68 0.22 45) 100%)",
                  boxShadow: "0 2px 10px oklch(0.58 0.24 30 / 0.45)",
                }}
              >
                👨‍🍳
              </div>
              <div className="leading-tight">
                <div
                  className="font-black tracking-wide"
                  style={{
                    fontFamily: "'Bangers', cursive",
                    letterSpacing: "0.06em",
                    fontSize: "1.15rem",
                    background: "linear-gradient(135deg, oklch(0.82 0.18 52) 0%, oklch(0.62 0.24 32) 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  THE STONED CHEF
                </div>
                <div className="text-xs text-muted-foreground hidden sm:block">
                  Deseronto, ON · Where we cure the munchies
                </div>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
              <Link href="/menu" className="font-bold text-foreground hover:text-primary transition-colors">
                Menu &amp; Prices
              </Link>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-primary" />
                {SEASONALLY_CLOSED
                  ? `Closed for Winter · Reopening ${SEASONAL_REOPEN_TEXT}`
                  : "Open Daily · 11am–7pm"}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                45 Dundas St, Deseronto
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/menu"
                className="md:hidden px-3 py-1.5 rounded-xl text-xs font-bold text-foreground hover:text-primary transition-colors"
                style={{
                  background: "oklch(0.22 0.02 30)",
                  border: "1px solid oklch(0.32 0.02 30)",
                }}
              >
                Menu
              </Link>

              {isAdmin && (
                <div className="hidden sm:flex items-center gap-2">
                  <button
                    onClick={() => router.push("/admin/dashboard")}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all hover:opacity-80"
                    style={{
                      background: "oklch(0.62 0.22 38 / 0.15)",
                      color: "oklch(0.82 0.16 48)",
                      border: "1px solid oklch(0.62 0.22 38 / 0.30)",
                    }}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Admin
                  </button>
                  <button
                    onClick={() => logoutMutation.mutate()}
                    aria-label="Sign out"
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all hover:opacity-80"
                    style={{
                      background: "oklch(0.22 0.02 30)",
                      color: "oklch(0.65 0.04 60)",
                      border: "1px solid oklch(0.30 0.02 30)",
                    }}
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {ONLINE_ORDERING_ENABLED && (
                <button
                  onClick={() => setCartOpen(true)}
                  aria-label={totalItems > 0 ? `Open cart with ${totalItems} items` : "Open cart"}
                  className="relative flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all hover:scale-105 active:scale-95"
                  style={{
                    background: "linear-gradient(135deg, oklch(0.58 0.24 30) 0%, oklch(0.65 0.22 45) 100%)",
                    color: "white",
                  }}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span className="hidden sm:inline">
                    {totalItems > 0 ? `$${(totalCents / 100).toFixed(2)}` : "Cart"}
                  </span>
                  {totalItems > 0 && (
                    <span
                      className="absolute -top-2 -right-2 w-5 h-5 rounded-full text-xs font-black flex items-center justify-center"
                      style={{ background: "oklch(0.97 0.01 60)", color: "oklch(0.13 0.01 30)" }}
                    >
                      {totalItems}
                    </span>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {ONLINE_ORDERING_ENABLED && (
        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      )}
    </>
  );
}
