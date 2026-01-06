import { useMemo, useState } from 'react'
import ProductGrid from '@/components/Product/ProductGrid'
import { ALL_PRODUCTS } from '@/constants'
import { useCart } from '@/context/CartContext'

const ProductsPage = () => {
  const { addToCart } = useCart()

  const [sortBy, setSortBy] = useState('featured')
  const [onlyInStock, setOnlyInStock] = useState(false)
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [priceFilter, setPriceFilter] = useState('all')

  const products = useMemo(() => {
    let filtered = [...ALL_PRODUCTS]

    if (onlyInStock) {
      filtered = filtered.filter((p) => p.inStock !== false)
    }

    if (categoryFilter !== 'all') {
      filtered = filtered.filter((p) => p.category === categoryFilter)
    }

    if (priceFilter !== 'all') {
      filtered = filtered.filter((p) => {
        if (priceFilter === 'under-1000') return p.price < 1000
        if (priceFilter === '1000-2000') return p.price >= 1000 && p.price <= 2000
        if (priceFilter === 'above-2000') return p.price > 2000
        return true
      })
    }

    if (sortBy === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'newest') {
      filtered.sort((a, b) => (b.id > a.id ? 1 : -1))
    }

    return filtered
  }, [onlyInStock, categoryFilter, priceFilter, sortBy])

  const handleAddToCart = (product) => {
    addToCart(product)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Page header */}
      <section className="pt-8 md:pt-10 lg:pt-12 pb-4 border-b border-gray-100 bg-gray-50/60">
        <div className="container mx-auto px-4 md:px-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-light tracking-tight mb-2">
            Shop All Products
          </h1>
          <p className="text-sm md:text-base text-gray-600 max-w-2xl">
            Browse all diecast cars, RC machines, playsets and gifts in one place. Use filters to
            quickly find what you love.
          </p>
        </div>
      </section>

      {/* Filters & sort bar */}
      <section className="py-4 md:py-6 border-b border-gray-100 bg-white">
        <div className="container mx-auto px-4 md:px-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-3 md:gap-4 text-sm">
            <span className="text-gray-700 font-medium">Filters:</span>

            {/* Price dropdown */}
            <div className="flex items-center gap-1">
              <span className="hidden md:inline text-xs text-gray-500">Price</span>
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                className="text-xs md:text-sm border border-gray-200 rounded-full px-3 py-1.5 bg-gray-50 hover:bg-white focus:outline-none focus:ring-2 focus:ring-black/5"
              >
                <option value="all">All prices</option>
                <option value="under-1000">Under ₹1000</option>
                <option value="1000-2000">₹1000 - ₹2000</option>
                <option value="above-2000">Above ₹2000</option>
              </select>
            </div>

            {/* Category dropdown */}
            <div className="flex items-center gap-1">
              <span className="hidden md:inline text-xs text-gray-500">Category</span>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="text-xs md:text-sm border border-gray-200 rounded-full px-3 py-1.5 bg-gray-50 hover:bg-white focus:outline-none focus:ring-2 focus:ring-black/5"
              >
                <option value="all">All types</option>
                <option value="hotwheels-mainline">Hot Wheels</option>
                <option value="premium-diecast">Premium</option>
                <option value="rc-cars-trucks">RC</option>
                <option value="playsets-tracks">Playsets</option>
                <option value="kids-toys-gifts">Kids & Gifts</option>
              </select>
            </div>

            {/* In stock toggle */}
            <button
              type="button"
              onClick={() => setOnlyInStock((prev) => !prev)}
              className={`px-3 py-1.5 rounded-full border text-xs md:text-sm transition-colors ${
                onlyInStock
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                  : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-300 hover:bg-white'
              }`}
            >
              In Stock only
            </button>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-600">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm border border-gray-200 rounded-full px-3 py-1.5 bg-gray-50 hover:bg-white focus:outline-none focus:ring-2 focus:ring-black/5"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>
      </section>

      {/* Products grid */}
      <section className="py-8 md:py-10 lg:py-12">
        <div className="container mx-auto px-4 md:px-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 md:p-6 lg:p-8">
            <div className="flex items-center justify-between mb-4 md:mb-6">
              <h2 className="text-lg md:text-xl font-semibold tracking-tight">All Products</h2>
              <p className="text-xs md:text-sm text-gray-500">
                Showing {products.length} item{products.length === 1 ? '' : 's'}
              </p>
            </div>
            <ProductGrid products={products} loading={false} onAddToCart={handleAddToCart} />
          </div>
        </div>
      </section>
    </div>
  )
}

export default ProductsPage
