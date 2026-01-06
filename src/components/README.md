# Components Directory

Reusable React components organized by feature/type.

## Structure

- **Layout/**: App-wide layout components (Header, Footer, Navigation, Container)
- **Common/**: Shared UI components (Button, Card, Modal, Loading, Input)
- **Product/**: Product-related components (ProductCard, ProductGrid, ProductDetail, ProductFilters)
- **Cart/**: Shopping cart components (CartItem, CartSummary, CartIcon)
- **Category/**: Category browsing components (CategoryCard, CategoryGrid, CategoryFilter)
- **Home/**: Homepage-specific components (Hero, FeaturedProducts, CategoryShowcase)

## Usage

Import components using the central index file:

```javascript
import { Header, Footer, ProductCard } from '@/components'
```

Or import directly:

```javascript
import ProductCard from '@/components/Product/ProductCard'
```
