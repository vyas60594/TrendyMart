import { Link } from 'react-router-dom'
import Navigation from './Navigation'
import MobileMenu from './MobileMenu'
import { ROUTES } from '@/constants'
import logoIcon from '@/assets/images/icon.png'

const Header = ({ cartItemCount = 0 }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-100 shadow-sm">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <MobileMenu />
          </div>

          {/* Logo / Brand */}
          <Link
            to={ROUTES.HOME}
            className="flex items-center gap-2 md:gap-2.5 hover:opacity-90 transition-opacity"
          >
            <img
              src={logoIcon}
              alt="TrendyMart logo"
              className="w-8 h-8 md:w-9 md:h-9 object-contain"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-lg md:text-xl font-medium tracking-tight">TrendyMart</span>
              <span className="hidden md:block text-[11px] uppercase tracking-[0.22em] text-gray-500">
                Diecast & RC Store
              </span>
            </div>
          </Link>

          {/* Desktop Navigation - Centered */}
          <div className="hidden lg:flex-1 lg:flex lg:justify-center">
            <Navigation />
          </div>

          {/* Right Side - Profile + Cart cluster */}
          <div className="flex items-center gap-2 md:gap-3 lg:gap-3.5 lg:px-1.5 lg:py-1 lg:bg-white/80 lg:border lg:border-gray-100 lg:rounded-full lg:shadow-sm">
            {/* Profile Icon */}
            <Link
              to="/profile"
              className="flex items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-full border border-gray-200 bg-white/90 hover:bg-gray-50 hover:border-gray-300 transition-colors"
              aria-label="Profile"
            >
              <svg
                className="w-5 h-5 md:w-6 md:h-6 text-gray-800"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <circle
                  cx="12"
                  cy="8.5"
                  r="3"
                  strokeWidth={1.6}
                />
                <path
                  d="M6.5 18.25C7.7 15.9 9.64 14.5 12 14.5c2.36 0 4.3 1.4 5.5 3.75"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  strokeWidth={1.4}
                />
              </svg>
            </Link>

            {/* Cart Icon */}
            <Link
              to={ROUTES.CART}
              className="relative flex items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-full border border-gray-900 bg-black text-white hover:bg-gray-900 hover:border-gray-900 transition-colors shadow-sm"
              aria-label="Shopping Cart"
            >
              <svg
                className="w-5 h-5 md:w-6 md:h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              {/* Cart Badge */}
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-white text-black text-[10px] font-semibold rounded-full flex items-center justify-center shadow-sm">
                  {cartItemCount > 99 ? '99+' : cartItemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
