const AboutPage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="pt-10 md:pt-14 lg:pt-16 pb-10 bg-gradient-to-b from-gray-50 via-white to-white border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-xl">
              <p className="uppercase tracking-[0.25em] text-[11px] md:text-xs text-gray-500 font-semibold mb-3">
                About TrendyMart
              </p>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-light tracking-tight mb-4">
                Curated Diecast & RC Collectibles for Every Age
              </h1>
              <p className="text-sm md:text-base text-gray-600 mb-4">
                TrendyMart started as a small passion project for scale models and radio-controlled
                machines. Today, we bring handpicked diecast cars, premium RC toys and playsets to
                enthusiasts and young fans across India.
              </p>
              <p className="text-sm md:text-base text-gray-600">
                Our goal is simple: make authentic, exciting collectibles accessible with a smooth
                shopping experience, transparent pricing and careful packaging.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 max-w-sm lg:max-w-md">
              <div className="rounded-2xl bg-white shadow-sm border border-gray-100 p-4 md:p-5 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gray-500 mb-1">
                    Collections
                  </p>
                  <p className="text-2xl md:text-3xl font-semibold">150+</p>
                </div>
                <p className="text-[11px] md:text-xs text-gray-500 mt-2">
                  Diecast, RC, playsets & accessories added and refreshed regularly.
                </p>
              </div>
              <div className="rounded-2xl bg-black text-white shadow-sm p-4 md:p-5 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gray-300 mb-1">
                    Orders shipped
                  </p>
                  <p className="text-2xl md:text-3xl font-semibold">5K+</p>
                </div>
                <p className="text-[11px] md:text-xs text-gray-300 mt-2">
                  Carefully packed with bubble wrap, corner guards and fragile handling.
                </p>
              </div>
              <div className="rounded-2xl bg-white shadow-sm border border-gray-100 p-4 md:p-5 flex flex-col justify-between col-span-2">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
                    Customer rating
                  </p>
                  <span className="text-xs text-emerald-600 font-medium">Verified</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <p className="text-2xl md:text-3xl font-semibold">4.8</p>
                  <p className="text-xs text-gray-500">/ 5.0</p>
                </div>
                <p className="text-[11px] md:text-xs text-gray-500 mt-2">
                  Based on marketplace and direct store feedback from collectors and parents.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story section */}
      <section className="py-10 md:py-14 lg:py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8 grid gap-10 lg:grid-cols-[1.4fr,1fr] lg:items-start">
          <div>
            <h2 className="text-xl md:text-2xl font-semibold tracking-tight mb-4">Our Story</h2>
            <p className="text-sm md:text-base text-gray-600 mb-3">
              What began as weekend hunts for rare diecast models soon turned into a small community
              of collectors trading, showcasing and sharing their finds. TrendyMart was created to
              bring the same excitement online, with a curated catalogue and reliable delivery.
            </p>
            <p className="text-sm md:text-base text-gray-600 mb-3">
              We focus on officially licensed brands, accurate detailing and play-friendly options
              so that both collectors and kids find something they love. Every product is checked
              for quality and authenticity before it goes live on the store.
            </p>
            <p className="text-sm md:text-base text-gray-600">
              Along the way, we have shipped thousands of orders, partnered with hobby groups and
              expanded into RC cars, playsets and gifting bundles tailored for birthdays and
              festivals.
            </p>
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 md:p-6 lg:p-7">
            <h3 className="text-sm font-semibold tracking-tight mb-3">What we care about</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span>
                  <strong className="font-medium">Authenticity first.</strong> We source from trusted
                  distributors and official channels only.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-500" />
                <span>
                  <strong className="font-medium">Collector-safe packing.</strong> We pack like the
                  box is going straight to a display shelf.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-amber-500" />
                <span>
                  <strong className="font-medium">Fair pricing.</strong> Transparent pricing with
                  offers clearly marked during sale periods.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-rose-500" />
                <span>
                  <strong className="font-medium">Support that listens.</strong> We try to respond to
                  queries and issues within 24 hours.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Timeline / milestones */}
      <section className="py-10 md:py-14 lg:py-16 bg-gray-50/70 border-y border-gray-100">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight mb-6 md:mb-8">
            Journey in Milestones
          </h2>
          <div className="relative">
            <div className="absolute left-3 md:left-4 top-0 bottom-0 w-px bg-gray-200" aria-hidden="true" />
            <div className="space-y-6 md:space-y-7">
              <div className="relative flex gap-4 md:gap-6">
                <span className="mt-1.5 h-3 w-3 rounded-full bg-black border-2 border-white shadow absolute left-1.5 md:left-2" />
                <div className="pl-8 md:pl-10">
                  <p className="text-xs md:text-sm text-gray-500 mb-1">2019</p>
                  <h3 className="text-sm md:text-base font-semibold mb-1">First marketplace listing</h3>
                  <p className="text-sm text-gray-600">
                    We listed our first batch of imported diecast cars online and shipped to
                    collectors in a few cities.
                  </p>
                </div>
              </div>
              <div className="relative flex gap-4 md:gap-6">
                <span className="mt-1.5 h-3 w-3 rounded-full bg-black border-2 border-white shadow absolute left-1.5 md:left-2" />
                <div className="pl-8 md:pl-10">
                  <p className="text-xs md:text-sm text-gray-500 mb-1">2021</p>
                  <h3 className="text-sm md:text-base font-semibold mb-1">Launching TrendyMart store</h3>
                  <p className="text-sm text-gray-600">
                    Our standalone store went live with focused collections for diecast and RC fans
                    across India.
                  </p>
                </div>
              </div>
              <div className="relative flex gap-4 md:gap-6">
                <span className="mt-1.5 h-3 w-3 rounded-full bg-black border-2 border-white shadow absolute left-1.5 md:left-2" />
                <div className="pl-8 md:pl-10">
                  <p className="text-xs md:text-sm text-gray-500 mb-1">2023</p>
                  <h3 className="text-sm md:text-base font-semibold mb-1">Expanding into RC & gifts</h3>
                  <p className="text-sm text-gray-600">
                    We added RC cars, trucks, playsets and curated gifting bundles for kids and
                    collectors.
                  </p>
                </div>
              </div>
              <div className="relative flex gap-4 md:gap-6">
                <span className="mt-1.5 h-3 w-3 rounded-full bg-black border-2 border-white shadow absolute left-1.5 md:left-2" />
                <div className="pl-8 md:pl-10">
                  <p className="text-xs md:text-sm text-gray-500 mb-1">Today</p>
                  <h3 className="text-sm md:text-base font-semibold mb-1">Community of enthusiasts</h3>
                  <p className="text-sm text-gray-600">
                    We continue to learn from our customers, add new lines and improve packing and
                    service with every batch.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="py-10 md:py-14 lg:py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="rounded-2xl border border-gray-100 bg-gray-50/80 p-6 md:p-8 lg:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="text-lg md:text-xl font-semibold tracking-tight mb-2">
                Building your next favourite shelf, one model at a time.
              </h2>
              <p className="text-sm md:text-base text-gray-600 max-w-xl">
                Explore our latest collections, limited runs and gifting ideas or reach out for
                specific requests and pre-orders.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="/products"
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-black text-white text-sm font-medium hover:bg-gray-900 transition-colors"
              >
                Browse collections
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-full border border-gray-300 bg-white text-sm font-medium text-gray-800 hover:bg-gray-50 hover:border-gray-400 transition-colors"
              >
                Contact us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
