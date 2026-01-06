# TrendyMart Components Guide

Complete guide to all components created for the TrendyMart e-commerce application.

## ✅ Components Created

### 📐 Layout Components (`/src/components/Layout/`)

#### Header
- **File**: `Header.jsx`
- **Features**: 
  - Sticky navigation bar
  - Logo/Brand name
  - Desktop navigation menu
  - Shopping cart icon with badge (dynamic count)
  - Mobile-responsive
- **Props**: 
  - `cartItemCount` (number): Number of items in cart

#### Footer
- **File**: `Footer.jsx`
- **Features**:
  - Organized footer links (Shop, Company, Legal)
  - Brand section
  - Copyright notice
  - Responsive grid layout

#### Navigation
- **File**: `Navigation.jsx`
- **Features**:
  - Desktop navigation menu
  - Clean link styling
  - Hover effects

#### MobileMenu
- **File**: `MobileMenu.jsx`
- **Features**:
  - Hamburger menu for mobile
  - Slide-down menu overlay
  - Mobile navigation links
  - Close functionality

---

### 🎨 Common Components (`/src/components/Common/`)

#### Button
- **File**: `Button.jsx`
- **Variants**: `primary`, `secondary`, `outline`, `ghost`, `link`
- **Sizes**: `sm`, `md`, `lg`, `xl`
- **Features**:
  - Multiple style variants
  - Size options
  - Disabled state
  - Focus states
  - Full customization via className

#### Card
- **File**: `Card.jsx`
- **Features**:
  - Clean white background
  - Optional hover shadow effect
  - Flexible content container

#### Loading
- **File**: `Loading.jsx`
- **Sizes**: `sm`, `md`, `lg`
- **Features**:
  - Spinning loader animation
  - Full-screen overlay option
  - Accessible (ARIA labels)

#### Input
- **File**: `Input.jsx`
- **Features**:
  - Label support
  - Error state display
  - Focus states
  - Forward ref support
  - Multiple input types

#### Badge
- **File**: `Badge.jsx`
- **Variants**: `default`, `secondary`, `success`, `warning`, `danger`
- **Features**:
  - Color-coded badges
  - Rounded design
  - Small, compact size

#### Modal
- **File**: `Modal.jsx`
- **Sizes**: `sm`, `md`, `lg`, `xl`
- **Features**:
  - Backdrop overlay
  - Close button
  - Title header
  - Scrollable content
  - Body scroll lock when open
  - Click outside to close

---

### 🛍️ Product Components (`/src/components/Product/`)

#### ProductCard
- **File**: `ProductCard.jsx`
- **Features**:
  - Product image with hover effect
  - Discount badges
  - Stock status indicator
  - Price display (with discount)
  - Add to cart button
  - Link to product detail page
  - Responsive design

#### ProductGrid
- **File**: `ProductGrid.jsx`
- **Features**:
  - Responsive grid layout (1-4 columns)
  - Loading state
  - Empty state handling
  - Renders ProductCard components

#### ProductDetail
- **File**: `ProductDetail.jsx`
- **Features**:
  - Image gallery with thumbnail navigation
  - Product title and pricing
  - Discount display
  - Description section
  - Specifications table
  - Quantity selector
  - Add to cart with quantity
  - Stock status

---

### 🛒 Cart Components (`/src/components/Cart/`)

#### CartItem
- **File**: `CartItem.jsx`
- **Features**:
  - Product image and details
  - Price display (with discounts)
  - Quantity controls (+/-)
  - Item total calculation
  - Remove item button
  - Link to product detail

#### CartSummary
- **File**: `CartSummary.jsx`
- **Features**:
  - Order summary card
  - Subtotal calculation
  - Shipping cost (free shipping threshold)
  - Total calculation
  - Proceed to checkout button
  - Continue shopping link
  - Sticky positioning

---

### 📂 Category Components (`/src/components/Category/`)

#### CategoryCard
- **File**: `CategoryCard.jsx`
- **Features**:
  - Category image display
  - Category name and description
  - Hover effects
  - Link to category page
  - Placeholder for missing images

#### CategoryGrid
- **File**: `CategoryGrid.jsx`
- **Features**:
  - Responsive grid layout
  - Renders CategoryCard components
  - Empty state handling

---

### 🏠 Home Components (`/src/components/Home/`)

#### Hero
- **File**: `Hero.jsx`
- **Features**:
  - Large, spacious hero section
  - Customizable title and subtitle
  - Call-to-action button
  - Centered layout
  - Responsive typography

#### FeaturedProducts
- **File**: `FeaturedProducts.jsx`
- **Features**:
  - Section header with "View All" link
  - ProductGrid integration
  - Loading state
  - Empty state
  - View All button

---

## 🛠️ Utility Functions (`/src/utils/`)

### formatPrice.js
- Formats price with currency symbol (INR default)
- Uses Intl.NumberFormat for localization

### truncateText.js
- Truncates text to specified length
- Adds ellipsis for long text

### formatDate.js
- Formats dates in readable format
- Short and long format options

### validation.js
- Email validation
- Phone number validation (Indian format)

---

## 📦 Usage Examples

### Importing Components

```javascript
// Single import
import Button from '@/components/Common/Button'
import ProductCard from '@/components/Product/ProductCard'

// Multiple imports from index
import { Button, Card, Loading, ProductCard, ProductGrid } from '@/components'
```

### Using Components

```javascript
// Button with variants
<Button variant="primary" size="lg">Click Me</Button>
<Button variant="outline" size="md">Cancel</Button>

// Product Card
<ProductCard 
  product={product} 
  onAddToCart={handleAddToCart}
/>

// Product Grid
<ProductGrid 
  products={products}
  loading={isLoading}
  onAddToCart={handleAddToCart}
/>

// Cart Item
<CartItem 
  item={cartItem}
  onUpdateQuantity={handleUpdateQuantity}
  onRemove={handleRemove}
/>

// Modal
<Modal 
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Confirm Action"
  size="md"
>
  <p>Modal content here</p>
</Modal>
```

---

## 🎨 Design Philosophy

All components follow these design principles:

1. **Minimal & Clean**: Simple, uncluttered designs
2. **Premium Feel**: High-quality, professional appearance
3. **Spacious Layout**: Generous padding and whitespace
4. **Consistent Styling**: Unified color palette and typography
5. **Responsive**: Mobile-first approach
6. **Accessible**: ARIA labels and keyboard navigation support
7. **Performance**: Optimized images and animations

---

## 🔄 Component Dependencies

```
Layout Components
├── Header → Navigation, MobileMenu
├── Footer → (standalone)
├── Navigation → (standalone)
└── MobileMenu → (standalone)

Common Components (reusable, no dependencies)

Product Components
├── ProductCard → Card, Button, Badge
├── ProductGrid → ProductCard, Loading
└── ProductDetail → Button, Badge, Loading

Cart Components
├── CartItem → Button
└── CartSummary → Card, Button

Category Components
├── CategoryCard → Card
└── CategoryGrid → CategoryCard

Home Components
├── Hero → Button
└── FeaturedProducts → ProductGrid, Button, Loading
```

---

## ✅ Component Status

- ✅ All Common components created
- ✅ All Product components created
- ✅ All Cart components created
- ✅ All Category components created
- ✅ All Home components created
- ✅ All Layout components created and enhanced
- ✅ All Utility functions created
- ✅ All components exported in index files
- ✅ Build successful, no errors

All components are ready to use! 🎉
