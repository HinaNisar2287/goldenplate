
"use client";

import { useCartStore } from "@/store/cart-store";
import { ShoppingCart, Check } from "lucide-react";
import { useState } from "react";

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

  function handleAddToCart() {
    addItem({ id, name, price, image });
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  }

  return (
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
  );
}
