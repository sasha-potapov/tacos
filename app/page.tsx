import Link from "next/link";
import Hero from "@/components/Hero";
import TacoCard from "@/components/TacoCard";
import WaveDivider from "@/components/WaveDivider";
import { tacos } from "@/data/tacos";

const steps = [
  {
    number: "01",
    title: "Pick your tacos",
    description: "Browse the menu and add as many tacos and toppings as you like.",
  },
  {
    number: "02",
    title: "We fire up the kitchen",
    description: "Every order is folded and cooked fresh once it lands with us.",
  },
  {
    number: "03",
    title: "It rides to your door",
    description: "A rider picks it up hot and brings it straight to you.",
  },
];

export default function HomePage() {
  const featured = tacos.filter((taco) => taco.tag === "Popular" || taco.tag === "New");

  return (
    <>
      <Hero />
      <WaveDivider />

      <section className="bg-ocean-100 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-bold text-ocean-900 sm:text-4xl">
            How your order gets to you
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="rounded-2xl bg-white p-6 shadow-sm">
                <span className="font-display text-3xl font-bold text-ocean-300">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-ocean-900">
                  {step.title}
                </h3>
                <p className="mt-2 font-body text-sm text-charcoal/80">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-bold text-ocean-900 sm:text-4xl">
                Crowd favorites
              </h2>
              <p className="mt-2 font-body text-charcoal/80">
                A few of the tacos people come back for.
              </p>
            </div>
            <Link
              href="/menu"
              className="rounded-full border border-ocean-300 px-5 py-2.5 font-body text-sm font-semibold text-ocean-800 transition-colors hover:border-ocean-500"
            >
              See the full menu
            </Link>
          </div>

          <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((taco) => (
              <TacoCard key={taco.slug} taco={taco} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
