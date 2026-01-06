import { Link } from 'react-router-dom'
import ProductGrid from '../Product/ProductGrid'
import Button from '../Common/Button'
import { ROUTES } from '@/constants'

const HotDeals = ({ products = [], loading = false, onAddToCart }) => {
  return (
    <section className="py-12 md:py-16 lg:py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-light">Hot Deals on Diecast & Toys</h2>
          <Link to={ROUTES.PRODUCTS}>
            <Button variant="ghost" size="sm">
              View all
            </Button>
          </Link>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 md:p-6">
          <ProductGrid products={products} loading={loading} onAddToCart={onAddToCart} />
        </div>
      </div>
    </section>
  )
}

export default HotDeals
