import { Link } from 'react-router-dom'
import Button from '../Common/Button'
import Card from '../Common/Card'
import { formatPrice } from '@/utils'
import { ROUTES } from '@/constants'

const CartSummary = ({ items = [], onCheckout }) => {
  const subtotal = items.reduce((sum, item) => {
    const itemPrice = item.discount
      ? item.price * (100 - item.discount) / 100
      : item.price
    return sum + itemPrice * item.quantity
  }, 0)

  const shipping = subtotal > 500 ? 0 : 50
  const total = subtotal + shipping

  return (
    <Card className="sticky top-24 p-6">
      <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

      <div className="space-y-4 mb-6">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          <span>
            {shipping === 0 ? (
              <span className="text-green-600">Free</span>
            ) : (
              formatPrice(shipping)
            )}
          </span>
        </div>
        {subtotal < 500 && (
          <p className="text-sm text-gray-500">
            Add {formatPrice(500 - subtotal)} more for free shipping
          </p>
        )}
        <div className="border-t border-gray-200 pt-4 flex justify-between text-lg font-semibold">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
      </div>

      <Button
        variant="primary"
        size="lg"
        className="w-full mb-4"
        onClick={onCheckout}
        disabled={items.length === 0}
      >
        Proceed to Checkout
      </Button>

      <Link
        to={ROUTES.PRODUCTS}
        className="block text-center text-sm text-gray-600 hover:text-black transition-colors"
      >
        Continue Shopping
      </Link>
    </Card>
  )
}

export default CartSummary
