import ProductGrid from '@/components/Product/ProductGrid'
import { ALL_PRODUCTS } from '@/constants'
import { useCart } from '@/context/CartContext'

const OffersPage = () => {
  const discountedProducts = ALL_PRODUCTS.filter((p) => p.price >= 1200)

  const { addToCart } = useCart()

  const handleAddToCart = (product) => {
    addToCart(product)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero / Page header */}
      <section className="pt-8 md:pt-10 lg:pt-12 pb-6 border-b border-gray-100 bg-gradient-to-b from-yellow-50/80 via-white to-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <p className="uppercase tracking-[0.2em] text-[11px] md:text-xs text-amber-600 font-semibold mb-2">
                Limited time offers
              </p>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-light tracking-tight mb-3">
                Hot Deals on Diecast, RC & Playsets
              </h1>
              <p className="text-sm md:text-base text-gray-600 max-w-xl">
                Discover curated deals on premium diecast models, RC cars and toy sets. Grab your
                favourites before they are gone.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <div className="px-4 py-3 rounded-2xl bg-white shadow-sm border border-gray-100 min-w-[160px]">
                <p className="text-[11px] uppercase tracking-[0.15em] text-gray-500 mb-1">
                  Up to
                </p>
                <p className="text-xl md:text-2xl font-semibold text-amber-600">30% OFF</p>
                <p className="text-xs text-gray-500 mt-1">on selected collections</p>
              </div>
              <div className="px-4 py-3 rounded-2xl bg-black text-white shadow-sm min-w-[160px]">
                <p className="text-[11px] uppercase tracking-[0.15em] text-gray-300 mb-1">
                  Weekend special
                </p>
                <p className="text-sm md:text-base font-medium">Free shipping above 1999</p>
                <p className="text-[11px] text-gray-300 mt-1">Auto-applied at checkout</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights strip */}
      <section className="py-4 border-b border-gray-100 bg-white/80">
        <div className="container mx-auto px-4 md:px-8 flex flex-wrap items-center gap-4 text-xs md:text-sm text-gray-700">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Verified authentic products</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            <span>Best price on popular collections</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-sky-500"></span>
            <span>Easy returns on damaged items</span>
          </div>
        </div>
      </section>

      {/* Featured offers grid */}
      <section className="py-8 md:py-10 lg:py-12 bg-gray-50/70">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between mb-6 md:mb-8">
            <h2 className="text-lg md:text-xl font-semibold tracking-tight">Featured Offers</h2>
            <p className="text-xs md:text-sm text-gray-500">
              Handpicked deals on premium and RC collections
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 md:p-6 lg:p-8">
            <ProductGrid
              products={discountedProducts.slice(0, 12)}
              loading={false}
              onAddToCart={handleAddToCart}
            />
          </div>
        </div>
      </section>

      {/* All offers section */}
      <section className="py-8 md:py-10 lg:py-12">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between mb-6 md:mb-8">
            <h2 className="text-lg md:text-xl font-semibold tracking-tight">All Active Offers</h2>
            <p className="text-xs md:text-sm text-gray-500">
              Explore every item currently on offer across categories
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 md:p-6 lg:p-8">
            <ProductGrid
              products={discountedProducts}
              loading={false}
              onAddToCart={handleAddToCart}
            />
          </div>
        </div>
      </section>
    </div>
  )
}

export default OffersPage
