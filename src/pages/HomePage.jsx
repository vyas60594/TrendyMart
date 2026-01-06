import { CATEGORIES } from '@/constants'
import { useCart } from '@/context/CartContext'
import BestSellers from '@/components/Home/BestSellers'
import HotDeals from '@/components/Home/HotDeals'
import WhyChooseUs from '@/components/Home/WhyChooseUs'
import Newsletter from '@/components/Home/Newsletter'
import CategoryGrid from '@/components/Category/CategoryGrid'
import ProductGrid from '@/components/Product/ProductGrid'
import hotwheelsMainline1 from '@/assets/images/hotwheels-mainline/hotwheels-mainline1.jpg.jpeg'
import hotwheelsMainline2 from '@/assets/images/hotwheels-mainline/hotwheels-mainline2.jpg.jpeg'
import premiumDiecast1 from '@/assets/images/premium-diecast/premium-diecast1.jpg.jpeg'
import premiumDiecast2 from '@/assets/images/premium-diecast/premium-diecast2.jpg.jpeg'
import rcCarsTrucks1 from '@/assets/images/rc-cars-trucks/rc-cars-trucks1.jpg.jpeg'
import rcCarsTrucks2 from '@/assets/images/rc-cars-trucks/rc-cars-trucks2.jpg.jpeg'
import playsetsTracks1 from '@/assets/images/playsets-tracks/playsets-tracks1.jpg.jpeg'
import playsetsTracks2 from '@/assets/images/playsets-tracks/playsets-tracks2.png.png'
import kidsToysGifts1 from '@/assets/images/kids-toys-gifts/kids-toys-gifts1.jpg.jpeg'
import kidsToysGifts2 from '@/assets/images/kids-toys-gifts/kids-toys-gifts2.jpg.jpeg'

const HomePage = () => {
  const { addToCart } = useCart()
  // Mock data for demonstration - replace with actual data
  const rcCarsProducts = [
    {
      id: 'rc-1',
      name: 'RC Monster Truck – Offroad Beast',
      price: 2599,
      image: rcCarsTrucks1,
      discount: 15,
      inStock: true,
    },
    {
      id: 'rc-2',
      name: 'RC Drift Racer – Street Edition',
      price: 2999,
      image: rcCarsTrucks2,
      discount: 10,
      inStock: true,
    },
    {
      id: 'rc-3',
      name: 'RC Buggy – Track Ready',
      price: 2399,
      image: rcCarsTrucks1,
      discount: 5,
      inStock: true,
    },
  ]

  const discountCarProducts = [
    {
      id: 'diecast-1',
      name: 'Imported Hot Wheels – Collector Pack',
      price: 899,
      image: hotwheelsMainline1,
      discount: 20,
      inStock: true,
    },
    {
      id: 'diecast-2',
      name: 'Mainline Diecast – Assorted Set',
      price: 749,
      image: hotwheelsMainline2,
      discount: 25,
      inStock: true,
    },
    {
      id: 'premium-1',
      name: 'Premium Diecast – Supercar Series',
      price: 1599,
      image: premiumDiecast1,
      discount: 18,
      inStock: true,
    },
    {
      id: 'premium-2',
      name: 'Premium Diecast – Classics Collection',
      price: 1499,
      image: premiumDiecast2,
      discount: 15,
      inStock: true,
    },
  ]

  const turblesProducts = [
    {
      id: 'turbo-1',
      name: 'Turbo Track Playset – Loop Blast',
      price: 1999,
      image: playsetsTracks1,
      discount: 12,
      inStock: true,
    },
    {
      id: 'turbo-2',
      name: 'Turbo Garage – Multi-level Parking',
      price: 2299,
      image: playsetsTracks2,
      discount: 10,
      inStock: true,
    },
    {
      id: 'turbo-3',
      name: 'Kids Turbo Gift Pack – Cars & Track',
      price: 1299,
      image: kidsToysGifts1,
      discount: 22,
      inStock: true,
    },
    {
      id: 'turbo-4',
      name: 'Turbo Racer Gift Set – Kids Edition',
      price: 1399,
      image: kidsToysGifts2,
      discount: 20,
      inStock: true,
    },
  ]

  const handleAddToCart = (product) => {
    addToCart(product)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero / intro */}
      <section className="pt-8 md:pt-10 lg:pt-12 pb-8 md:pb-10 bg-gradient-to-b from-gray-50 via-white to-white border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <p className="uppercase tracking-[0.25em] text-[11px] md:text-xs text-gray-500 font-semibold mb-2">
              TrendyMart
            </p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-light tracking-tight mb-3">
              Diecast & RC Store for Collectors and Kids
            </h1>
            <p className="text-sm md:text-base text-gray-600 max-w-xl mb-4">
              Premium diecast cars, RC machines, playsets and toy bundles curated for display
              shelves and race tracks alike.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="/products"
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-black text-white text-sm font-medium hover:bg-gray-900 transition-colors"
              >
                Shop all products
              </a>
              <a
                href="/offers"
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-full border border-gray-300 bg-white text-sm font-medium text-gray-800 hover:bg-gray-50 hover:border-gray-400 transition-colors"
              >
                View offers
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 max-w-xs lg:max-w-sm">
            <div className="rounded-2xl bg-white shadow-sm border border-gray-100 p-4 text-sm text-gray-700">
              <p className="text-[11px] uppercase tracking-[0.18em] text-gray-500 mb-1">
                Collections
              </p>
              <p className="text-lg font-semibold mb-1">Hot Wheels, Premium & RC</p>
              <p className="text-[11px] text-gray-500">
                Mix of mainline, premium diecast and RC machines.
              </p>
            </div>
            <div className="rounded-2xl bg-black text-white shadow-sm p-4 text-sm">
              <p className="text-[11px] uppercase tracking-[0.18em] text-gray-300 mb-1">
                Shipping
              </p>
              <p className="text-lg font-semibold mb-1">Collector-safe packing</p>
              <p className="text-[11px] text-gray-300">
                Bubble wrap, corner guards and fragile handling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-10 md:py-14 lg:py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-light text-center mb-8 md:mb-10">
            Shop by Collections
          </h2>
          <CategoryGrid categories={CATEGORIES} />
        </div>
      </section>

      {/* Trending Products - RC Cars */}
      <BestSellers
        products={rcCarsProducts}
        loading={false}
        onAddToCart={handleAddToCart}
      />

      {/* Trending Products - Discount Car */}
      <HotDeals
        products={discountCarProducts}
        loading={false}
        onAddToCart={handleAddToCart}
      />

      {/* Trending Products - Kids Toys & Gifts */}
      <section className="py-10 md:py-14 lg:py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl font-light">Kids Toys & Gifts</h2>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 md:p-6">
            <ProductGrid products={turblesProducts} loading={false} onAddToCart={handleAddToCart} />
          </div>
        </div>
      </section>

      {/* Map / Location Section */}
      <section className="py-10 md:py-14 lg:py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
            <div className="md:w-1/3">
              <h2 className="text-2xl md:text-3xl font-light mb-3">Store Location</h2>
              <p className="text-sm md:text-base text-gray-600 mb-3">
                TrendyMart Diecast & RC Store (Dummy Location)
              </p>
              <p className="text-sm text-gray-600 mb-2">
                123 Raceway Street,
                <br />
                Model Town, New Delhi 110001,
                <br />
                India
              </p>
              <p className="text-sm text-gray-500 mb-1">
                Open: Mon - Sat, 11:00 AM - 8:00 PM
              </p>
              <p className="text-sm text-gray-500">
                This is a sample address. Replace with your actual store details and map embed
                when ready.
              </p>
            </div>
            <div className="md:w-2/3">
              <div className="w-full h-64 md:h-80 rounded-2xl overflow-hidden bg-gray-200">
                <iframe
                  title="TrendyMart Store Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.651821566249!2d77.2089999150827!3d28.58253898244232!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sModel%20Town%2C%20New%20Delhi!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <WhyChooseUs />

      {/* Newsletter Section */}
      <Newsletter />
    </div>
  )
}

export default HomePage
