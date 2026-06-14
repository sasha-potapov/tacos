import TacoCard from "@/components/TacoCard";
import { tacos } from "@/data/tacos";

export default function MenuPage() {
  return (
    <section className="bg-cream py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-ocean-100 px-4 py-1.5 font-body text-sm font-semibold text-ocean-800">
            🌮 Two signature tacos, built your way
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold text-ocean-900 sm:text-5xl">
            The taco menu
          </h1>
          <p className="mt-3 font-body text-charcoal/80">
            Every taco is hand-folded to order. Pick your toppings, add it to
            your order, and check out from the cart whenever you&apos;re ready.
          </p>
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {tacos.map((taco) => (
            <TacoCard key={taco.slug} taco={taco} />
          ))}
        </div>
      </div>
    </section>
  );
}
