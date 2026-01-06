// Generated demo products using all images in src/assets/images
// Replace this with real product data or API integration later.

import accessoriesDisplay from '@/assets/images/accessories-display.jpg.jpeg'
import hotwheels1 from '@/assets/images/hotwheels-mainline/hotwheels-mainline1.jpg.jpeg'
import hotwheels2 from '@/assets/images/hotwheels-mainline/hotwheels-mainline2.jpg.jpeg'
import hotwheels3 from '@/assets/images/hotwheels-mainline/hotwheels-mainline3.jpg.jpeg'
import hotwheels4 from '@/assets/images/hotwheels-mainline/hotwheels-mainline4.jpg.jpeg'
import hotwheels5 from '@/assets/images/hotwheels-mainline/hotwheels-mainline5.jpg.jpeg'
import hotwheels6 from '@/assets/images/hotwheels-mainline/hotwheels-mainline6.jpg.jpeg'
import kids1 from '@/assets/images/kids-toys-gifts/kids-toys-gifts1.jpg.jpeg'
import kids2 from '@/assets/images/kids-toys-gifts/kids-toys-gifts2.jpg.jpeg'
import kids3 from '@/assets/images/kids-toys-gifts/kids-toys-gifts3.jpg.jpeg'
import kids4 from '@/assets/images/kids-toys-gifts/kids-toys-gifts4.jpg.jpeg'
import kids5 from '@/assets/images/kids-toys-gifts/kids-toys-gifts5.jpg.jpeg'
import kids6 from '@/assets/images/kids-toys-gifts/kids-toys-gifts6.jpg.jpeg'
import tracks1 from '@/assets/images/playsets-tracks/playsets-tracks1.jpg.jpeg'
import tracks2 from '@/assets/images/playsets-tracks/playsets-tracks2.png.png'
import tracks3 from '@/assets/images/playsets-tracks/playsets-tracks3.png.png'
import tracks4 from '@/assets/images/playsets-tracks/playsets-tracks4.jpg.jpeg'
import tracks5 from '@/assets/images/playsets-tracks/playsets-tracks5.jpg.jpeg'
import tracks6 from '@/assets/images/playsets-tracks/playsets-tracks6.jpg.jpeg'
import premium1 from '@/assets/images/premium-diecast/premium-diecast1.jpg.jpeg'
import premium2 from '@/assets/images/premium-diecast/premium-diecast2.jpg.jpeg'
import premium3 from '@/assets/images/premium-diecast/premium-diecast3.jpg.jpeg'
import premium4 from '@/assets/images/premium-diecast/premium-diecast4.jpg.jpeg'
import premium5 from '@/assets/images/premium-diecast/premium-diecast5.jpg.jpeg'
import premium6 from '@/assets/images/premium-diecast/premium-diecast6.jpg.jpeg'
import rc1 from '@/assets/images/rc-cars-trucks/rc-cars-trucks1.jpg.jpeg'
import rc2 from '@/assets/images/rc-cars-trucks/rc-cars-trucks2.jpg.jpeg'
import rc3 from '@/assets/images/rc-cars-trucks/rc-cars-trucks3.jpg.jpeg'
import rc4 from '@/assets/images/rc-cars-trucks/rc-cars-trucks4.jpg.jpeg'
import rc5 from '@/assets/images/rc-cars-trucks/rc-cars-trucks5.jpg.jpeg'
import rc6 from '@/assets/images/rc-cars-trucks/rc-cars-trucks6.jpg.jpeg'

export const ALL_PRODUCTS = [
  // Accessories display
  {
    id: 'acc-1',
    name: 'Diecast Accessories Display Pack',
    price: 999,
    image: accessoriesDisplay,
    category: 'accessories',
    inStock: true,
  },
  // Hot Wheels mainline
  {
    id: 'hw-1',
    name: 'Hot Wheels Mainline – Street Racer',
    price: 299,
    image: hotwheels1,
    category: 'hotwheels-mainline',
    inStock: true,
  },
  {
    id: 'hw-2',
    name: 'Hot Wheels Mainline – Drift Machine',
    price: 299,
    image: hotwheels2,
    category: 'hotwheels-mainline',
    inStock: true,
  },
  {
    id: 'hw-3',
    name: 'Hot Wheels Mainline – Track Star',
    price: 299,
    image: hotwheels3,
    category: 'hotwheels-mainline',
    inStock: true,
  },
  {
    id: 'hw-4',
    name: 'Hot Wheels Mainline – Muscle Edition',
    price: 299,
    image: hotwheels4,
    category: 'hotwheels-mainline',
    inStock: true,
  },
  {
    id: 'hw-5',
    name: 'Hot Wheels Mainline – Hyper Speed',
    price: 299,
    image: hotwheels5,
    category: 'hotwheels-mainline',
    inStock: true,
  },
  {
    id: 'hw-6',
    name: 'Hot Wheels Mainline – Collector Piece',
    price: 349,
    image: hotwheels6,
    category: 'hotwheels-mainline',
    inStock: true,
  },
  // Premium diecast
  {
    id: 'pd-1',
    name: 'Premium Diecast – Supercar Series',
    price: 1599,
    image: premium1,
    category: 'premium-diecast',
    inStock: true,
  },
  {
    id: 'pd-2',
    name: 'Premium Diecast – JDM Legends',
    price: 1699,
    image: premium2,
    category: 'premium-diecast',
    inStock: true,
  },
  {
    id: 'pd-3',
    name: 'Premium Diecast – Classic Collection',
    price: 1499,
    image: premium3,
    category: 'premium-diecast',
    inStock: true,
  },
  {
    id: 'pd-4',
    name: 'Premium Diecast – Rally Icons',
    price: 1599,
    image: premium4,
    category: 'premium-diecast',
    inStock: true,
  },
  {
    id: 'pd-5',
    name: 'Premium Diecast – Hyper Series',
    price: 1699,
    image: premium5,
    category: 'premium-diecast',
    inStock: true,
  },
  {
    id: 'pd-6',
    name: 'Premium Diecast – Limited Edition',
    price: 1899,
    image: premium6,
    category: 'premium-diecast',
    inStock: true,
  },
  // RC cars & trucks
  {
    id: 'rc-1',
    name: 'RC Monster Truck – Offroad Beast',
    price: 2599,
    image: rc1,
    category: 'rc-cars-trucks',
    inStock: true,
  },
  {
    id: 'rc-2',
    name: 'RC Drift Racer – Street Edition',
    price: 2999,
    image: rc2,
    category: 'rc-cars-trucks',
    inStock: true,
  },
  {
    id: 'rc-3',
    name: 'RC Buggy – Track Ready',
    price: 2399,
    image: rc3,
    category: 'rc-cars-trucks',
    inStock: true,
  },
  {
    id: 'rc-4',
    name: 'RC Rock Crawler – Trail Master',
    price: 2799,
    image: rc4,
    category: 'rc-cars-trucks',
    inStock: true,
  },
  {
    id: 'rc-5',
    name: 'RC Stadium Truck – Pro Edition',
    price: 2899,
    image: rc5,
    category: 'rc-cars-trucks',
    inStock: true,
  },
  {
    id: 'rc-6',
    name: 'RC Short Course – Race Ready',
    price: 2699,
    image: rc6,
    category: 'rc-cars-trucks',
    inStock: true,
  },
  // Playsets & tracks
  {
    id: 'ps-1',
    name: 'Track Playset – Loop Blast',
    price: 1999,
    image: tracks1,
    category: 'playsets-tracks',
    inStock: true,
  },
  {
    id: 'ps-2',
    name: 'Track Pack – City Chase',
    price: 1799,
    image: tracks2,
    category: 'playsets-tracks',
    inStock: true,
  },
  {
    id: 'ps-3',
    name: 'Track Extension – Mega Ramp',
    price: 1499,
    image: tracks3,
    category: 'playsets-tracks',
    inStock: true,
  },
  {
    id: 'ps-4',
    name: 'Garage Playset – Multi-level Parking',
    price: 2299,
    image: tracks4,
    category: 'playsets-tracks',
    inStock: true,
  },
  {
    id: 'ps-5',
    name: 'City Track – Downtown Dash',
    price: 1899,
    image: tracks5,
    category: 'playsets-tracks',
    inStock: true,
  },
  {
    id: 'ps-6',
    name: 'Ultimate Track Set – Turbo Loop',
    price: 2499,
    image: tracks6,
    category: 'playsets-tracks',
    inStock: true,
  },
  // Kids toys & gifts
  {
    id: 'kt-1',
    name: 'Kids Gift Pack – Starter Set',
    price: 1299,
    image: kids1,
    category: 'kids-toys-gifts',
    inStock: true,
  },
  {
    id: 'kt-2',
    name: 'Kids Gift Pack – Racer Bundle',
    price: 1399,
    image: kids2,
    category: 'kids-toys-gifts',
    inStock: true,
  },
  {
    id: 'kt-3',
    name: 'Kids Turbo Gift Pack – Cars & Track',
    price: 1499,
    image: kids3,
    category: 'kids-toys-gifts',
    inStock: true,
  },
  {
    id: 'kt-4',
    name: 'Kids Turbo Gift Pack – Mega Fun',
    price: 1599,
    image: kids4,
    category: 'kids-toys-gifts',
    inStock: true,
  },
  {
    id: 'kt-5',
    name: 'Kids Surprise Pack – Diecast Mix',
    price: 1199,
    image: kids5,
    category: 'kids-toys-gifts',
    inStock: true,
  },
  {
    id: 'kt-6',
    name: 'Kids Track & Cars Gift Box',
    price: 1699,
    image: kids6,
    category: 'kids-toys-gifts',
    inStock: true,
  },
]
