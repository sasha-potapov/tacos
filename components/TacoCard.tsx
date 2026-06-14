"use client";

import Image from "next/image";
import type { Taco } from "@/data/tacos";
import { useCart } from "./CartContext";

const tagStyles: Record<string, string> = {
  Popular: "bg-chili-500 text-white",
  Spicy: "bg-chili-600 text-white",
  Vegetarian: "bg-ocean-500 text-white",
  New: "bg-ocean-900 text-white",
};

export default function TacoCard({ taco }: { taco: Taco }) {
  const { items, addItem, removeItem } = useCart();
  const quantity = items[taco.slug] ?? 0;

  return (
    <div className="ticket-card ticket-seam relative flex flex-col overflow-hidden shadow-ticket">
      <div className="relative h-48 w-full">
        <Image
          src={taco.image}
          alt={`${taco.name} taco with ${taco.toppings.join(", ").toLowerCase()}`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
        {taco.tag && (
          <span
            className={`absolute left-4 top-4 rounded-full px-3 py-1 font-body text-xs font-semibold ${tagStyles[taco.tag]}`}
          >
            {taco.tag}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6 pt-8">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-xl font-bold text-ocean-900">{taco.name}</h3>
          <span className="font-display text-lg font-semibold text-chili-500">
            ${taco.price.toFixed(2)}
          </span>
        </div>

        <p className="font-body text-sm text-charcoal/80">{taco.description}</p>

        <ul className="mt-1 flex flex-wrap gap-1.5">
          {taco.toppings.map((topping) => (
            <li
              key={topping}
              className="rounded-full bg-ocean-50 px-2.5 py-1 font-body text-xs text-ocean-800"
            >
              {topping}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between pt-4">
          {quantity === 0 ? (
            <button
              type="button"
              onClick={() => addItem(taco.slug)}
              className="w-full rounded-full bg-ocean-500 px-4 py-2 font-body text-sm font-semibold text-white transition-colors hover:bg-ocean-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean-700"
            >
              Add to order
            </button>
          ) : (
            <div className="flex w-full items-center justify-between rounded-full border border-ocean-200 bg-ocean-50 px-2 py-1">
              <button
                type="button"
                aria-label={`Remove one ${taco.name} taco`}
                onClick={() => removeItem(taco.slug)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white font-bold text-ocean-700 shadow-sm transition-colors hover:bg-ocean-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean-700"
              >
                &minus;
              </button>
              <span className="font-body text-sm font-semibold text-ocean-900">
                {quantity} in order
              </span>
              <button
                type="button"
                aria-label={`Add one more ${taco.name} taco`}
                onClick={() => addItem(taco.slug)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white font-bold text-ocean-700 shadow-sm transition-colors hover:bg-ocean-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean-700"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
