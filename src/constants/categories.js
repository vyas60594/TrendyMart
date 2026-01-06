// Product categories tailored for diecast cars, RC cars and toys
import hotwheelsMainline1 from '@/assets/images/hotwheels-mainline/hotwheels-mainline1.jpg.jpeg'
import premiumDiecast1 from '@/assets/images/premium-diecast/premium-diecast1.jpg.jpeg'
import rcCarsTrucks1 from '@/assets/images/rc-cars-trucks/rc-cars-trucks1.jpg.jpeg'
import playsetsTracks1 from '@/assets/images/playsets-tracks/playsets-tracks1.jpg.jpeg'
import accessoriesDisplay from '@/assets/images/accessories-display.jpg.jpeg'
import kidsToysGifts1 from '@/assets/images/kids-toys-gifts/kids-toys-gifts1.jpg.jpeg'

export const CATEGORIES = [
  {
    id: 1,
    name: 'Hot Wheels & Mainline',
    slug: 'hotwheels-mainline',
    description: 'Mainline Hot Wheels and entry-level diecast cars',
    image: hotwheelsMainline1,
  },
  {
    id: 2,
    name: 'Premium Diecast',
    slug: 'premium-diecast',
    description: 'Premium series, limited editions and collector-grade models',
    image: premiumDiecast1,
  },
  {
    id: 3,
    name: 'RC Cars & Trucks',
    slug: 'rc-cars-trucks',
    description: 'High-performance RC cars, buggies and monster trucks',
    image: rcCarsTrucks1,
  },
  {
    id: 4,
    name: 'Playsets & Tracks',
    slug: 'playsets-tracks',
    description: 'Race tracks, garages and playsets for your collection',
    image: playsetsTracks1,
  },
  {
    id: 5,
    name: 'Accessories & Display',
    slug: 'accessories-display',
    description: 'Protective cases, display stands and accessories',
    image: accessoriesDisplay,
  },
  {
    id: 6,
    name: 'Kids Toys & Gifts',
    slug: 'kids-toys-gifts',
    description: 'Toys, gift packs and starter sets for young racers',
    image: kidsToysGifts1,
  },
]
