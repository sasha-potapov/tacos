import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-ocean-50 to-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-ocean-100 px-4 py-1.5 font-body text-sm font-semibold text-ocean-800">
            🌊 Made fresh, kitchen to door
          </span>

          <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-ocean-900 sm:text-5xl lg:text-6xl">
            Tacos that ride
            <br />
            straight to your door.
          </h1>

          <p className="mt-5 max-w-md font-body text-lg text-charcoal/80">
            One kitchen, one craft: hand-folded tacos with bold toppings,
            cooked to order and delivered while everything is still warm.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/menu"
              className="rounded-full bg-chili-500 px-6 py-3 font-body text-sm font-semibold text-white shadow-ticket transition-colors hover:bg-chili-600"
            >
              View the menu
            </Link>
            <Link
              href="/about"
              className="rounded-full border border-ocean-300 bg-white px-6 py-3 font-body text-sm font-semibold text-ocean-800 transition-colors hover:border-ocean-500"
            >
              Delivery area &amp; hours
            </Link>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-md">
          <div className="absolute inset-0 rounded-[2.5rem] bg-ocean-200/60" />
          <div className="absolute inset-4 overflow-hidden rounded-[2rem] shadow-ticket">
            <Image
              src="https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=1000&q=80"
              alt="Two freshly made tacos topped with slaw and crema, ready to serve"
              fill
              priority
              sizes="(max-width: 1024px) 80vw, 480px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
