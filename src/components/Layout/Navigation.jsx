import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ROUTES } from '@/constants'

const Navigation = () => {
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false)

  const location = useLocation()

  const navLinks = [
    { to: ROUTES.HOME, label: 'Home' },
    { to: ROUTES.PRODUCTS, label: 'Shop' },
    { to: '/offers', label: 'Offers' },
    { to: '/categories', label: 'Categories' },
  ]

  const moreLinks = [
    { to: '/about', label: 'About' },
  ]

  return (
    <nav className="hidden lg:flex items-center space-x-4 xl:space-x-6">
      {navLinks.map((link) => {
        const isActive =
          link.to === '/' ? location.pathname === '/' : location.pathname.startsWith(link.to)

        return (
          <Link
            key={link.to}
            to={link.to}
            className={`relative px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              isActive
                ? 'text-black bg-gray-100'
                : 'text-gray-700 hover:text-black hover:bg-gray-50'
            }`}
          >
            {link.label}
            {isActive && (
              <span className="absolute -bottom-1 left-4 right-4 h-px rounded-full bg-black/80" />
            )}
          </Link>
        )
      })}

      {moreLinks.map((link) => (
        <Link
          key={link.to}
          to={link.to}
          className="text-sm font-medium text-gray-700 hover:text-black transition-colors"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  )
}

export default Navigation
