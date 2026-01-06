import { Link } from 'react-router-dom'
import Card from '../Common/Card'
import Button from '../Common/Button'
import Badge from '../Common/Badge'
import { formatPrice } from '@/utils'
import { ROUTES } from '@/constants'

const ProductCard = ({ product, onAddToCart }) => {
  const { id, name, price, image, discount, inStock = true } = product

  return (
    <Card
      hover
      className="group h-full flex flex-col rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200 bg-white"
    >
      <Link to={`${ROUTES.PRODUCT_DETAIL.replace(':id', id)}`}>
        <div className="relative aspect-square bg-gray-100 overflow-hidden rounded-t-2xl">
          <img
            src={image || '/placeholder-product.jpg'}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {discount && (
            <Badge variant="danger" className="absolute top-3 left-3">
              {discount}% OFF
            </Badge>
          )}
          {!inStock && (
            <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center">
              <Badge variant="secondary">Out of Stock</Badge>
            </div>
          )}
        </div>
      </Link>

      <div className="p-4 md:p-5 lg:p-6 flex flex-col flex-grow">
        <Link to={`${ROUTES.PRODUCT_DETAIL.replace(':id', id)}`}>
          <h3 className="text-base md:text-lg font-medium mb-2 line-clamp-2 hover:text-gray-600 transition-colors">
            {name}
          </h3>
        </Link>

        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-lg md:text-xl font-semibold tracking-tight">
            {formatPrice(price)}
          </span>
          {discount && (
            <span className="text-sm text-gray-500 line-through">
              {formatPrice(price * (100 / (100 - discount)))}
            </span>
          )}
        </div>

        <div className="mt-auto">
          <Button
            variant="primary"
            size="sm"
            className="w-full rounded-full flex items-center justify-center gap-2"
            disabled={!inStock}
            onClick={(e) => {
              e.preventDefault()
              if (onAddToCart) onAddToCart(product)
            }}
          >
            {inStock ? (
              <>
                <span>Add to Cart</span>
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-white/10">
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.8}
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-2 5h13"
                    />
                  </svg>
                </span>
              </>
            ) : (
              'Out of Stock'
            )}
          </Button>
        </div>
      </div>
    </Card>
  )
}

export default ProductCard
