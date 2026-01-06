import CartItem from '@/components/Cart/CartItem'
import CartSummary from '@/components/Cart/CartSummary'
import { useCart } from '@/context/CartContext'

const CartPage = () => {
  const { items, updateQuantity, removeFromCart, clearCart } = useCart()

  const handleCheckout = () => {
    // Placeholder for checkout flow
    alert('Checkout flow not implemented yet.')
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="pt-8 md:pt-10 lg:pt-12 pb-4 border-b border-gray-100 bg-gray-50/60">
        <div className="container mx-auto px-4 md:px-8 flex items-baseline justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-light tracking-tight mb-2">
              Shopping Cart
            </h1>
            <p className="text-sm md:text-base text-gray-600">
              Review your selected items, update quantities or move back to shop for more.
            </p>
          </div>
          {items.length > 0 && (
            <button
              onClick={clearCart}
              className="text-xs md:text-sm text-gray-500 hover:text-black underline-offset-4 hover:underline"
            >
              Clear cart
            </button>
          )}
        </div>
      </section>

      <section className="py-8 md:py-10 lg:py-12">
        <div className="container mx-auto px-4 md:px-8 grid gap-8 lg:grid-cols-[minmax(0,2fr),minmax(320px,1fr)]">
          <div>
            {items.length === 0 ? (
              <div className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 text-center">
                <h2 className="text-lg md:text-xl font-semibold mb-2">Your cart is empty</h2>
                <p className="text-sm md:text-base text-gray-600 mb-4">
                  Start exploring our collections and add your favourite models and playsets here.
                </p>
                <a
                  href="/products"
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-black text-white text-sm font-medium hover:bg-gray-900 transition-colors"
                >
                  Browse products
                </a>
              </div>
            ) : (
              <div className="bg-white border border-gray-100 rounded-2xl px-4 md:px-6 lg:px-8 divide-y divide-gray-200">
                {items.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeFromCart}
                  />
                ))}
              </div>
            )}
          </div>

          <div>
            <CartSummary items={items} onCheckout={handleCheckout} />
          </div>
        </div>
      </section>
    </div>
  )
}

export default CartPage
