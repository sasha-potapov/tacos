export default function Footer() {
  return (
    <footer className="border-t border-ocean-100 bg-ocean-900 text-ocean-50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
          <div>
            <p className="font-display text-xl font-bold text-white">Austin&apos;s best tacos</p>
            <p className="mt-2 max-w-xs text-sm text-ocean-200">
              Fresh tacos, made to order and delivered fast across town.
            </p>
          </div>

          <div className="text-sm text-ocean-200">
            <p className="font-semibold text-white">Kitchen hours</p>
            <p className="mt-2">Tue&ndash;Sun, 11:00&ndash;22:00</p>
            <p>Closed Mondays</p>
          </div>

          <div className="text-sm text-ocean-200">
            <p className="font-semibold text-white">Order &amp; delivery</p>
            <p className="mt-2">hello@austinsbesttacos.example</p>
            <p>+1 (555) 010-1234</p>
          </div>
        </div>

        <p className="mt-10 border-t border-ocean-800 pt-6 text-xs text-ocean-300">
          &copy; {new Date().getFullYear()} Austin&apos;s best tacos. All tacos made fresh, every wave.
        </p>
      </div>
    </footer>
  );
}
