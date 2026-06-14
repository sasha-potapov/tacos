"use client";

import { useState } from "react";
import Image from "next/image";
import { extraToppingsFor, type Taco } from "@/data/tacos";
import { useCart } from "./CartContext";

const tagStyles: Record<string, string> = {
  Popular: "bg-chili-500 text-white",
  Spicy: "bg-chili-600 text-white",
  Vegetarian: "bg-ocean-500 text-white",
  New: "bg-ocean-900 text-white",
};

function ToppingToggle({
  topping,
  selected,
  onToggle,
}: {
  topping: string;
  selected: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onToggle}
      className={`rounded-full px-2.5 py-1 font-body text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean-700 ${
        selected
          ? "bg-ocean-500 text-white hover:bg-ocean-600"
          : "border border-ocean-200 bg-white text-ocean-800 hover:border-ocean-400"
      }`}
    >
      <span aria-hidden="true" className="mr-1">
        {selected ? "✓" : "+"}
      </span>
      {topping}
    </button>
  );
}

export default function TacoCard({ taco }: { taco: Taco }) {
  const { addLine } = useCart();
  const [selected, setSelected] = useState<string[]>(taco.defaultToppings);
  const [justAdded, setJustAdded] = useState(false);

  const extras = extraToppingsFor(taco);

  const toggle = (topping: string) => {
    setJustAdded(false);
    setSelected((prev) =>
      prev.includes(topping)
        ? prev.filter((t) => t !== topping)
        : [...prev, topping]
    );
  };

  const handleAdd = () => {
    addLine(taco.slug, selected);
    setSelected(taco.defaultToppings);
    setJustAdded(true);
  };

  return (
    <div className="ticket-card ticket-seam relative flex flex-col overflow-hidden shadow-ticket">
      <div className="relative h-48 w-full">
        <Image
          src={taco.image}
          alt={`${taco.name} with ${taco.toppings.join(", ").toLowerCase()}`}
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

        <div className="mt-1">
          <p className="font-body text-xs font-semibold uppercase tracking-wide text-ocean-700">
            Toppings
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {taco.toppings.map((topping) => (
              <ToppingToggle
                key={topping}
                topping={topping}
                selected={selected.includes(topping)}
                onToggle={() => toggle(topping)}
              />
            ))}
          </div>
        </div>

        {extras.length > 0 && (
          <div>
            <p className="font-body text-xs font-semibold uppercase tracking-wide text-charcoal/50">
              Add extras
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {extras.map((topping) => (
                <ToppingToggle
                  key={topping}
                  topping={topping}
                  selected={selected.includes(topping)}
                  onToggle={() => toggle(topping)}
                />
              ))}
            </div>
          </div>
        )}

        <div className="mt-auto pt-4">
          <button
            type="button"
            onClick={handleAdd}
            className="w-full rounded-full bg-ocean-500 px-4 py-2 font-body text-sm font-semibold text-white transition-colors hover:bg-ocean-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean-700"
          >
            Add to order
          </button>
          {justAdded && (
            <p
              role="status"
              className="mt-2 text-center font-body text-xs font-medium text-ocean-700"
            >
              Added to your order — tweak the toppings to add another.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
