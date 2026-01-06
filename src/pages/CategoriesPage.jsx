import CategoryGrid from '@/components/Category/CategoryGrid'
import { CATEGORIES } from '@/constants'

const CategoriesPage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="pt-8 md:pt-12 lg:pt-14 pb-6 border-b border-gray-100 bg-gradient-to-b from-gray-50 via-white to-white">
        <div className="container mx-auto px-4 md:px-8">
          <p className="uppercase tracking-[0.25em] text-[11px] md:text-xs text-gray-500 font-semibold mb-2">
            Browse by category
          </p>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-light tracking-tight mb-3">
            Find the Right Collection for Your Shelf
          </h1>
          <p className="text-sm md:text-base text-gray-600 max-w-2xl">
            Explore Hot Wheels mainlines, premium diecast, RC machines, tracks and curated kids
            bundles. Start from a category to quickly narrow down your favourites.
          </p>
        </div>
      </section>

      {/* Category overview stats */}
      <section className="py-5 border-b border-gray-100 bg-white/80">
        <div className="container mx-auto px-4 md:px-8 flex flex-wrap items-center gap-4 text-xs md:text-sm text-gray-700">
          <div className="px-3 py-2 rounded-full border border-gray-200 bg-gray-50 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-black" />
            <span>{CATEGORIES.length} curated categories</span>
          </div>
          <div className="px-3 py-2 rounded-full border border-gray-200 bg-gray-50 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>Mix of collectors and play-friendly lines</span>
          </div>
          <div className="px-3 py-2 rounded-full border border-gray-200 bg-gray-50 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
            <span>Updated as new ranges arrive</span>
          </div>
        </div>
      </section>

      {/* Categories grid */}
      <section className="py-10 md:py-14 lg:py-16 bg-gray-50/70">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between mb-6 md:mb-8">
            <h2 className="text-lg md:text-xl font-semibold tracking-tight">All Categories</h2>
            <p className="text-xs md:text-sm text-gray-500">
              Choose a category to explore products tailored to that theme
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 md:p-6 lg:p-8">
            <CategoryGrid categories={CATEGORIES} />
          </div>
        </div>
      </section>
    </div>
  )
}

export default CategoriesPage
