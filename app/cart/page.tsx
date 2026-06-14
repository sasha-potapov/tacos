"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/CartContext";
import { tacos } from "@/data/tacos";

const DELIVERY_FEE = 2.5;

export default function CartPage() {
  const { items, addItem, removeItem, clearCart, totalPrice } = useCart();
  const [placed, setPlaced] = useState(false);

  const entries = Object.entries(items)
    .map(([slug, quantity]) => ({
      taco: tacos.find((t) => t.slug === slug),
      quantity,
    }))
    .filter((entry): entry is { taco: (typeof tacos)[number]; quantity: number } =>
      Boolean(entry.taco)
    );

  const isEmpty = entries.length === 0;
  const total = totalPrice + (isEmpty ? 0 : DELIVERY_FEE);

  const handlePlaceOrder = () => {
    setPlaced(true);
    clearCart();
  };

  if (placed) {
    return (
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
          <span className="text-5xl">🌊🌮</span>
          <h1 className="mt-4 font-display text-3xl font-bold text-ocean-900">
            Order received!
          </h1>
          <p className="mt-3 font-body text-charcoal/80">
            Thanks for your order. The kitchen is firing up and your tacos
            will be on their way shortly.
          </p>
          <Link
            href="/menu"
            className="mt-8 inline-flex rounded-full bg-ocean-500 px-6 py-3 font-body text-sm font-semibold text-white transition-colors hover:bg-ocean-600"
          >
            Back to the menu
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-cream py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h1 className="font-display text-4xl font-bold text-ocean-900">Your order</h1>

        {isEmpty ? (
          <div className="mt-10 rounded-2xl border border-dashed border-ocean-200 bg-white p-10 text-center">
            <p className="font-body text-charcoal/80">
              Your order is empty. Add a few tacos from the menu to get started.
            </p>
            <Link
              href="/menu"
              className="mt-6 inline-flex rounded-full bg-ocean-500 px-6 py-3 font-body text-sm font-semibold text-white transition-colors hover:bg-ocean-600"
            >
              Browse the menu
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-3">
            <ul className="space-y-4 lg:col-span-2">
              {entries.map(({ taco, quantity }) => (
                <li
                  key={taco.slug}
                  className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm"
                >
                  <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl">
                    <Image
                      src={taco.image}
                      alt={`${taco.name} taco`}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1">
                    <p className="font-display font-bold text-ocean-900">{taco.name}</p>
                    <p className="font-body text-sm text-charcoal/70">
                      ${taco.price.toFixed(2)} each
                    </p>
                  </div>

                  <div className="flex items-center gap-2 rounded-full border border-ocean-200 bg-ocean-50 px-2 py-1">
                    <button
                      type="button"
                      aria-label={`Remove one ${taco.name}`}
                      onClick={() => removeItem(taco.slug)}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white font-bold text-ocean-700 shadow-sm transition-colors hover:bg-ocean-100"
                    >
                      &minus;
                    </button>
                    <span className="w-6 text-center font-body text-sm font-semibold text-ocean-900">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={`Add one more ${taco.name}`}
                      onClick={() => addItem(taco.slug)}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white font-bold text-ocean-700 shadow-sm transition-colors hover:bg-ocean-100"
                    >
                      +
                    </button>
                  </div>

                  <p className="w-16 text-right font-display font-bold text-ocean-900">
                    ${(taco.price * quantity).toFixed(2)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="ticket-card ticket-seam h-fit shadow-ticket">
              <div className="space-y-3 p-6 pt-8">
                <h2 className="font-display text-xl font-bold text-ocean-900">Summary</h2>
                <div className="flex justify-between font-body text-sm text-charcoal/80">
                  <span>Subtotal</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-body text-sm text-charcoal/80">
                  <span>Delivery</span>
                  <span>${DELIVERY_FEE.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t border-ocean-100 pt-3 font-display text-lg font-bold text-ocean-900">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  className="mt-2 w-full rounded-full bg-chili-500 px-4 py-3 font-body text-sm font-semibold text-white transition-colors hover:bg-chili-600"
                >
                  Place order
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
