import { Link } from 'react-router-dom'
import ProductGrid from '../Product/ProductGrid'
import Button from '../Common/Button'
import Loading from '../Common/Loading'
import { ROUTES } from '@/constants'

const FeaturedProducts = ({ products, loading = false, onAddToCart, title = 'Featured Products', className = '' }) => {
  return (
    <section className={`py-16 md:py-24 ${className}`}>
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl font-light">{title}</h2>
          <Link to={ROUTES.PRODUCTS}>
            <Button variant="ghost" size="sm">
              View All →
            </Button>
          </Link>
        </div>

        {loading ? (
          <Loading />
        ) : (
          <>
            <ProductGrid products={products} onAddToCart={onAddToCart} />
            {products && products.length > 0 && (
              <div className="text-center mt-12">
                <Link to={ROUTES.PRODUCTS}>
                  <Button variant="outline">View All Products</Button>
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}

export default FeaturedProducts
