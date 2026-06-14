import Image from "next/image";

const faqs = [
  {
    question: "Where do you deliver?",
    answer:
      "We currently deliver within a 5 km radius of the kitchen. Enter your address at checkout and we'll let you know if you're in range.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Most orders arrive within 30-40 minutes of being placed, depending on how busy the kitchen is.",
  },
  {
    question: "Can I customize toppings?",
    answer:
      "Each taco on the menu comes with a set topping list designed by our kitchen. If you have an allergy, let us know in your order notes.",
  },
];

export default function AboutPage() {
  return (
    <section className="bg-cream py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-ocean-100 px-4 py-1.5 font-body text-sm font-semibold text-ocean-800">
              📍 About Austin&apos;s best tacos
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold text-ocean-900 sm:text-5xl">
              A small kitchen, cooking close to home.
            </h1>
            <p className="mt-4 font-body text-charcoal/80">
              Austin&apos;s best tacos started as a single grill and a short menu of tacos
              worth riding across town for. We keep the menu small so every
              order is cooked fresh, folded by hand, and out the door while
              it&apos;s still hot.
            </p>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-ticket">
            <Image
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1000&q=80"
              alt="Tacos plated and ready for delivery"
              fill
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="font-display text-xl font-bold text-ocean-900">
              Delivery area
            </h2>
            <p className="mt-2 font-body text-sm text-charcoal/80">
              We deliver within a 5 km radius of our kitchen on Coastal Ave.
              Outside that range? You can still order for pickup.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="font-display text-xl font-bold text-ocean-900">
              Kitchen hours
            </h2>
            <p className="mt-2 font-body text-sm text-charcoal/80">
              Tuesday&ndash;Sunday, 11:00&ndash;22:00. Closed Mondays for
              prep and rest.
            </p>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="font-display text-2xl font-bold text-ocean-900">
            Frequently asked
          </h2>
          <div className="mt-6 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl bg-white p-5 shadow-sm"
              >
                <summary className="cursor-pointer list-none font-display font-bold text-ocean-900">
                  {faq.question}
                </summary>
                <p className="mt-2 font-body text-sm text-charcoal/80">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
