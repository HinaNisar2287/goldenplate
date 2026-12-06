
"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cart-store";

export default function CartLink() {
  const itemCount = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0)
  );

  return (
    <Link
      href="/cart"
      aria-label={`Cart, ${itemCount} items`}
      className="flex items-center gap-2 text-sm font-medium text-[#F5F1E8] transition hover:text-[#D4AF37]"
    >
      <span className="relative">
        <ShoppingBag size={19} />

        <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D4AF37] px-1 text-[10px] font-bold text-black">
          {itemCount}
        </span>
      </span>
      Cart
    </Link>
  );
}
