
"use client";

import { useCartStore } from "@/store/cart-store";
import { ShoppingCart, Check, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

type AddToCartButtonProps = {
  id: string;
  name: string;
  price: number;
  image?: string | null;
};

export default function AddToCartButton({
  id,
  name,
  price,
  image,
}: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;

    const timer = setTimeout(() => {
      setAdded(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, [added]);

  function handleAddToCart() {
    addItem({ id, name, price, image });
    setAdded(true);
  }

  return (
    <>
      <button
        onClick={handleAddToCart}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-3 font-semibold text-black transition hover:bg-[#e5c45b]"
      >
        {added ? (
          <>
            <Check size={18} />
            Added to Cart
          </>
        ) : (
          <>
            <ShoppingCart size={18} />
            Add to Cart
          </>
        )}
      </button>

      {added && (
        <div className="fixed bottom-5 left-1/2 z-50 flex w-[calc(100%-32px)] max-w-md -translate-x-1/2 items-center justify-between gap-3 rounded-xl border border-[#D4AF37]/40 bg-[#181818] p-4 text-white shadow-2xl">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#D4AF37]">
              Successfully added!
            </p>
            <p className="truncate text-sm text-gray-300">{name}</p>
          </div>

          <Link
            href="/cart"
            className="flex shrink-0 items-center gap-2 rounded-lg bg-[#D4AF37] px-3 py-2 text-sm font-semibold text-black transition hover:bg-[#e5c45b]"
          >
            View Cart
            <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </>
  );
}
