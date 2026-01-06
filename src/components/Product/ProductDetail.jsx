import { useState } from 'react'
import Button from '../Common/Button'
import Badge from '../Common/Badge'
import Loading from '../Common/Loading'
import { formatPrice } from '@/utils'

const ProductDetail = ({ product, loading = false, onAddToCart }) => {
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)

  if (loading) {
    return <Loading />
  }

  if (!product) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Product not found.</p>
      </div>
    )
  }

  const { name, price, images = [], description, discount, inStock = true, specifications = {} } = product
  const displayImages = images.length > 0 ? images : ['/placeholder-product.jpg']
  const discountPrice = discount ? price * (100 - discount) / 100 : price

  const handleQuantityChange = (delta) => {
    setQuantity((prev) => Math.max(1, prev + delta))
  }

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart({ ...product, quantity })
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
      {/* Image Gallery */}
      <div>
        <div className="aspect-square bg-gray-100 mb-4 overflow-hidden">
          <img
            src={displayImages[selectedImage]}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>
        {displayImages.length > 1 && (
          <div className="flex gap-2 overflow-x-auto">
            {displayImages.map((img, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`flex-shrink-0 w-20 h-20 border-2 ${
                  selectedImage === index ? 'border-black' : 'border-transparent'
                } overflow-hidden`}
              >
                <img src={img} alt={`${name} ${index + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div>
        <h1 className="text-3xl md:text-4xl font-light mb-4">{name}</h1>

        <div className="flex items-baseline gap-4 mb-6">
          <span className="text-3xl md:text-4xl font-semibold">
            {formatPrice(discountPrice)}
          </span>
          {discount && (
            <>
              <span className="text-xl text-gray-500 line-through">
                {formatPrice(price)}
              </span>
              <Badge variant="danger">{discount}% OFF</Badge>
            </>
          )}
        </div>

        {description && (
          <div className="mb-8">
            <h2 className="text-lg font-semibold mb-3">Description</h2>
            <p className="text-gray-600 leading-relaxed whitespace-pre-line">{description}</p>
          </div>
        )}

        {Object.keys(specifications).length > 0 && (
          <div className="mb-8">
            <h2 className="text-lg font-semibold mb-3">Specifications</h2>
            <dl className="space-y-2">
              {Object.entries(specifications).map(([key, value]) => (
                <div key={key} className="flex border-b border-gray-200 pb-2">
                  <dt className="font-medium w-1/3">{key}:</dt>
                  <dd className="text-gray-600">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {/* Quantity & Add to Cart */}
        <div className="space-y-4">
          {inStock && (
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium">Quantity:</span>
              <div className="flex items-center border border-gray-300">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  className="px-4 py-2 hover:bg-gray-100 transition-colors"
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="px-6 py-2 border-x border-gray-300">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  className="px-4 py-2 hover:bg-gray-100 transition-colors"
                >
                  +
                </button>
              </div>
            </div>
          )}

          <Button
            variant="primary"
            size="lg"
            className="w-full"
            disabled={!inStock}
            onClick={handleAddToCart}
          >
            {inStock ? 'Add to Cart' : 'Out of Stock'}
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
