import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/constants'

const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false)

  const navLinks = [
    { to: ROUTES.HOME, label: 'Home' },
    { to: ROUTES.PRODUCTS, label: 'Shop' },
    { to: '/offers', label: 'Offers' },
  ]

  const categoryLinks = [
    { to: '/category/face-care', label: 'Face Care' },
    { to: '/category/skin-care', label: 'Skin Care' },
    { to: '/category/hair-care', label: 'Hair Care' },
  ]

  const moreLinks = [
    { to: '/about', label: 'About' },
  ]

  return (
    <>
      {/* Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-10 h-10"
        aria-label="Toggle menu"
      >
        {isOpen ? (
          <svg
            className="w-6 h-6"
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
        ) : (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        )}
      </button>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setIsOpen(false)}
          />
          <div className="fixed top-16 left-0 right-0 bg-white border-b border-gray-200 z-50 lg:hidden shadow-lg max-h-[calc(100vh-4rem)] overflow-y-auto">
            <nav className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block text-base font-medium text-gray-700 hover:text-black transition-colors py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              {/* Categories Dropdown */}
              <div>
                <button
                  onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
                  className="w-full flex items-center justify-between text-base font-medium text-gray-700 hover:text-black transition-colors py-2"
                >
                  Categories
                  <svg
                    className={`w-4 h-4 transition-transform ${isCategoriesOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {isCategoriesOpen && (
                  <div className="pl-4 mt-1 space-y-1">
                    {categoryLinks.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        className="block text-sm text-gray-600 hover:text-black transition-colors py-2"
                        onClick={() => setIsOpen(false)}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {moreLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block text-base font-medium text-gray-700 hover:text-black transition-colors py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </>
      )}
    </>
  )
}

export default MobileMenu
