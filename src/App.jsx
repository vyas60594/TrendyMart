import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Header, Footer } from './components/Layout'
import { HomePage, ProductsPage, OffersPage, AboutPage, CategoriesPage, ProfilePage, NotFoundPage } from './pages'
import CartPage from './pages/CartPage'
import { ROUTES } from './constants'
import { CartProvider, useCart } from './context/CartContext'

const AppContent = () => {
  const { totalItems } = useCart()

  return (
    <div className="flex flex-col min-h-screen">
      <Header cartItemCount={totalItems} />
      <main className="flex-grow">
        <Routes>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.PRODUCTS} element={<ProductsPage />} />
          <Route path="/offers" element={<OffersPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path={ROUTES.CART} element={<CartPage />} />
          <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </BrowserRouter>
  )
}

export default App
