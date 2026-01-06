# TrendyMart Directory Structure

Professional, scalable directory structure for the TrendyMart e-commerce application.

## 📁 Project Structure

```
TrendyMart/
├── public/                  # Static assets served directly
│   ├── images/             # Public images
│   └── vite.svg
│
├── src/
│   ├── assets/             # Static assets (imported in code)
│   │   ├── images/         # Product images, logos, banners
│   │   ├── icons/          # SVG icons, icon sets
│   │   └── fonts/          # Custom fonts (if any)
│   │
│   ├── components/         # Reusable React components
│   │   ├── Layout/         # Layout components (Header, Footer, Navigation)
│   │   ├── Common/         # Common/shared components (Button, Card, Modal, Loading)
│   │   ├── Product/        # Product-related components (ProductCard, ProductGrid, ProductDetail)
│   │   ├── Cart/           # Cart-related components (CartItem, CartSummary)
│   │   ├── Category/       # Category components (CategoryCard, CategoryGrid)
│   │   ├── Home/           # Homepage-specific components (Hero, FeaturedProducts)
│   │   └── index.js        # Central export file for clean imports
│   │
│   ├── pages/              # Page components (route-level components)
│   │   ├── HomePage.jsx
│   │   ├── ProductsPage.jsx
│   │   ├── ProductDetailPage.jsx
│   │   ├── CategoryPage.jsx
│   │   ├── CartPage.jsx
│   │   ├── CheckoutPage.jsx
│   │   ├── NotFoundPage.jsx
│   │   └── index.js        # Central export file
│   │
│   ├── context/            # React Context providers
│   │   ├── CartContext.jsx
│   │   ├── ProductContext.jsx
│   │   └── index.js
│   │
│   ├── hooks/              # Custom React hooks
│   │   ├── useCart.js
│   │   ├── useProducts.js
│   │   ├── useLocalStorage.js
│   │   ├── useWindowSize.js
│   │   └── index.js
│   │
│   ├── utils/              # Utility functions and helpers
│   │   ├── formatPrice.js
│   │   ├── formatDate.js
│   │   ├── truncateText.js
│   │   ├── validation.js
│   │   └── index.js
│   │
│   ├── constants/          # Application constants
│   │   ├── categories.js   # Product categories data
│   │   ├── routes.js       # Route paths
│   │   ├── apiEndpoints.js # API endpoints (future backend)
│   │   ├── theme.js        # Theme constants (colors, spacing)
│   │   └── index.js
│   │
│   ├── services/           # API services and data fetching
│   │   ├── productService.js
│   │   ├── cartService.js
│   │   ├── categoryService.js
│   │   └── index.js
│   │
│   ├── styles/             # Additional styles (if needed)
│   │   └── globals.css     # Global styles (if any)
│   │
│   ├── App.jsx             # Main App component
│   ├── App.css             # App-specific styles (if any)
│   ├── main.jsx            # Application entry point
│   └── index.css           # Global styles + Tailwind imports
│
├── postcss.config.js       # PostCSS configuration
├── vite.config.js          # Vite configuration
├── package.json            # Dependencies and scripts
└── README.md               # Project documentation
```

## 🎯 Directory Purposes

### `/src/components`
Reusable UI components organized by feature/type. Each subdirectory contains related components.

- **Layout/**: App-wide layout components (Header, Footer, Navigation)
- **Common/**: Shared components used across the app (Button, Card, Modal)
- **Product/**: Product display and detail components
- **Cart/**: Shopping cart related components
- **Category/**: Category browsing components
- **Home/**: Homepage-specific components

### `/src/pages`
Page-level components that represent routes. These compose components from `/components`.

### `/src/context`
React Context providers for global state management (Cart, Products, User, etc.)

### `/src/hooks`
Custom React hooks for reusable logic (cart operations, API calls, localStorage, etc.)

### `/src/utils`
Pure utility functions (formatting, validation, helpers). No React dependencies.

### `/src/constants`
Static data and configuration constants (categories, routes, theme values, API endpoints)

### `/src/services`
API service functions and data fetching logic. Ready for future backend integration.

### `/src/assets`
Static assets that are imported in code (images, icons, fonts)

## 🔄 Import Patterns

### Using Index Files
Index files enable cleaner imports:

```javascript
// Instead of:
import Header from '../components/Layout/Header'
import Footer from '../components/Layout/Footer'

// You can use:
import { Header, Footer } from '../components'
```

### Recommended Import Order
1. React and external libraries
2. Internal components (from `/components`)
3. Context/hooks
4. Utils
5. Constants
6. Styles

Example:
```javascript
import { useState } from 'react'
import { Header, Footer, ProductCard } from '@/components'
import { useCart } from '@/hooks'
import { formatPrice } from '@/utils'
import { CATEGORIES } from '@/constants'
import './styles.css'
```

## 🚀 Future Scalability

This structure is designed to:
- ✅ Scale with growing feature set
- ✅ Support future backend integration (services layer ready)
- ✅ Enable easy code splitting and lazy loading
- ✅ Maintain clean separation of concerns
- ✅ Support multiple developers working in parallel
- ✅ Allow easy testing (each layer can be tested independently)
