import { Link } from 'react-router-dom'
import Button from '../Common/Button'
import { formatPrice } from '@/utils'
import { ROUTES } from '@/constants'

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const { id, name, price, image, quantity, discount } = item
  const itemTotal = discount 
    ? (price * (100 - discount) / 100) * quantity 
    : price * quantity

  const handleQuantityChange = (delta) => {
    if (onUpdateQuantity) {
      onUpdateQuantity(id, quantity + delta)
    }
  }

  const handleRemove = () => {
    if (onRemove) {
      onRemove(id)
    }
  }

  return (
    <div className="flex gap-4 md:gap-6 py-6 border-b border-gray-200">
      {/* Product Image */}
      <Link
        to={`${ROUTES.PRODUCT_DETAIL.replace(':id', id)}`}
        className="flex-shrink-0 w-20 h-20 md:w-24 md:h-24 bg-gray-100 overflow-hidden"
      >
        <img
          src={image || '/placeholder-product.jpg'}
          alt={name}
          className="w-full h-full object-cover"
        />
      </Link>

      {/* Product Info */}
      <div className="flex-grow min-w-0">
        <Link
          to={`${ROUTES.PRODUCT_DETAIL.replace(':id', id)}`}
          className="block mb-2"
        >
          <h3 className="text-base md:text-lg font-medium hover:text-gray-600 transition-colors line-clamp-2">
            {name}
          </h3>
        </Link>

        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-lg font-semibold">
            {formatPrice(discount ? price * (100 - discount) / 100 : price)}
          </span>
          {discount && (
            <span className="text-sm text-gray-500 line-through">
              {formatPrice(price)}
            </span>
          )}
        </div>

        {/* Quantity Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center border border-gray-300">
            <button
              onClick={() => handleQuantityChange(-1)}
              className="px-3 py-1 hover:bg-gray-100 transition-colors"
              disabled={quantity <= 1}
            >
              -
            </button>
            <span className="px-4 py-1 border-x border-gray-300 min-w-[3rem] text-center">
              {quantity}
            </span>
            <button
              onClick={() => handleQuantityChange(1)}
              className="px-3 py-1 hover:bg-gray-100 transition-colors"
            >
              +
            </button>
          </div>

          <div className="text-right">
            <p className="text-lg font-semibold">{formatPrice(itemTotal)}</p>
          </div>
        </div>
      </div>

      {/* Remove Button */}
      <button
        onClick={handleRemove}
        className="flex-shrink-0 text-gray-400 hover:text-black transition-colors self-start"
        aria-label="Remove item"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  )
}

export default CartItem
