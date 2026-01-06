import { Link } from 'react-router-dom'
import Card from '../Common/Card'
import { ROUTES } from '@/constants'

const CategoryCard = ({ category, className = '' }) => {
  const { id, name, slug, description, image } = category

  return (
    <Link to={`${ROUTES.CATEGORY.replace(':slug', slug)}`} className={className}>
      <Card hover className="h-full">
        <div className="aspect-square bg-gray-100 overflow-hidden">
          {image ? (
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-200">
              <span className="text-4xl">📦</span>
            </div>
          )}
        </div>
        <div className="p-6 text-center">
          <h3 className="text-xl font-semibold mb-2">{name}</h3>
          {description && (
            <p className="text-sm text-gray-600">{description}</p>
          )}
        </div>
      </Card>
    </Link>
  )
}

export default CategoryCard
