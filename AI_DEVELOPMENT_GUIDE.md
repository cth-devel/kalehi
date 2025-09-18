# 🤖 AI Development Guide - Anvogue eCommerce Template

> **For AI Assistants & Developers** - This guide contains everything you need to know about the Anvogue project structure, patterns, and development approach.

## 📋 Project Overview

**Anvogue** is a modern, multipurpose eCommerce template built with React 18 + Next.js 14. It supports 20+ homepage variations across different niches (fashion, cosmetics, jewelry, furniture, etc.) with full eCommerce functionality.

## 🏗️ Architecture & Tech Stack

### Core Technologies
- **Framework**: Next.js 14.0.3 (App Router)
- **UI Library**: React 18
- **Styling**: TailwindCSS 3.3.0 + SCSS/SASS
- **Language**: TypeScript 5
- **State Management**: React Context API (no Redux)
- **Icons**: Phosphor Icons
- **Animations**: Framer Motion
- **Carousels**: Swiper, React Slick
- **No jQuery** - Pure React approach

### Project Structure
```
anvogue/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── homepages/         # 20+ Homepage variations
│   │   │   ├── fashion2/      # Fashion variations
│   │   │   ├── cosmetic1/     # Cosmetic variations
│   │   │   ├── jewelry/       # Jewelry specific
│   │   │   ├── furniture/     # Furniture specific
│   │   │   └── ...           # Other niches
│   │   ├── shop/              # 8+ Shop page variations
│   │   │   ├── default/       # Standard shop
│   │   │   ├── filter-canvas/ # Canvas filter
│   │   │   └── ...           # Other shop layouts
│   │   ├── product/           # 10+ Product detail variations
│   │   │   ├── default/       # Standard product
│   │   │   ├── countdown-timer/ # With timer
│   │   │   └── ...           # Other product layouts
│   │   ├── cart/              # Shopping cart
│   │   ├── checkout/          # Checkout process
│   │   ├── blog/              # Blog functionality
│   │   └── layout.tsx         # Root layout
│   ├── components/            # Reusable components
│   │   ├── Header/           # Navigation components
│   │   ├── Product/          # Product-related components
│   │   ├── Modal/            # Modal components
│   │   ├── Slider/           # Carousel components
│   │   └── [Niche]/          # Niche-specific components
│   ├── context/              # React Context providers
│   │   ├── CartContext.tsx   # Shopping cart state
│   │   ├── WishlistContext.tsx # Wishlist state
│   │   └── ...               # Other contexts
│   ├── data/                 # JSON data files
│   │   ├── Product.json      # Product data
│   │   ├── Blog.json         # Blog data
│   │   └── Testimonial.json  # Testimonial data
│   ├── styles/               # SCSS stylesheets
│   │   ├── globals.scss      # Global styles
│   │   └── [component].scss  # Component styles
│   └── type/                 # TypeScript definitions
│       ├── ProductType.tsx   # Product interface
│       └── ...               # Other types
```

## 🎨 Design System

### Color Palette (CSS Variables)
```scss
:root {
  --green: #D2EF9A;        // Primary green
  --black: #1F1F1F;        // Main text
  --secondary: #696C70;    // Secondary text
  --secondary2: #A0A0A0;   // Light secondary
  --white: #ffffff;        // Background
  --surface: #F7F7F7;      // Surface color
  --red: #DB4444;          // Sale/error
  --purple: #8684D4;       // Accent purple
  --success: #3DAB25;      // Success green
  --yellow: #ECB018;       // Warning/sale
  --pink: #F4407D;         // Accent pink
  --line: #E9E9E9;         // Border color
}
```

### TailwindCSS Configuration
- **Custom colors** defined in `tailwind.config.ts`
- **Container padding**: 16px default
- **JIT mode** enabled for performance
- **Responsive breakpoints** standard

## 🛒 E-Commerce Features

### Core Shopping Functionality
- **Shopping Cart**: Add/remove/update quantities
- **Wishlist**: Save products for later
- **Product Comparison**: Compare multiple products
- **Quick View**: Modal product preview
- **Search**: Modal search with filters
- **Checkout**: Multi-step checkout process

### Product Management
```typescript
interface ProductType {
    id: string
    category: string          // 'fashion', 'cosmetics', etc.
    type: string             // 'top', 'dress', etc.
    name: string
    gender: string           // 'men', 'women', 'unisex'
    new: boolean             // New product flag
    sale: boolean            // On sale flag
    rate: number             // Rating 1-5
    price: number            // Current price
    originPrice: number      // Original price
    brand: string
    sold: number             // Units sold
    quantity: number         // Stock quantity
    quantityPurchase: number // Default purchase qty
    sizes: string[]          // Available sizes
    variation: Variation[]   // Color variations
    thumbImage: string[]     // Thumbnail images
    images: string[]         // Full images
    description: string
    action: string           // 'quick shop', etc.
    slug: string             // URL slug
}

interface Variation {
    color: string
    colorCode: string        // Hex color
    colorImage: string       // Color swatch image
    image: string            // Product image
}
```

## 🔧 Development Patterns

### Component Structure
```typescript
// Standard component pattern
interface ComponentProps {
    data?: ProductType[]
    start?: number
    limit?: number
    props?: string          // CSS classes
    style?: string          // Component style variant
}

const Component: React.FC<ComponentProps> = ({ 
    data, 
    start = 0, 
    limit = 4, 
    props = "",
    style = "default" 
}) => {
    // Component logic
    return (
        <div className={`component-wrapper ${props}`}>
            {/* Component JSX */}
        </div>
    )
}
```

### Context Usage Pattern
```typescript
// Context consumption pattern
const { cartState, addToCart, updateCart } = useCart()
const { wishlistState, addToWishlist } = useWishlist()
const { openModalCart } = useModalCartContext()

const handleAddToCart = () => {
    addToCart(product)
    openModalCart()
}
```

### State Management
- **Cart Context**: Shopping cart state
- **Wishlist Context**: Wishlist state  
- **Compare Context**: Product comparison
- **Modal Contexts**: Modal visibility states
- **Local State**: Component-specific state with useState

## 📱 Responsive Design Approach

### Mobile-First with TailwindCSS
```typescript
// Responsive class pattern
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
    {/* Responsive grid */}
</div>

// Spacing pattern
<div className="py-4 md:py-8 lg:py-12 xl:py-16">
    {/* Responsive padding */}
</div>
```

### Breakpoint Strategy
- **Mobile**: Default (no prefix)
- **Tablet**: `md:` (768px+)
- **Desktop**: `lg:` (1024px+)
- **Large Desktop**: `xl:` (1280px+)

## 🎯 Niche-Specific Components

### Component Organization
```
components/
├── Home1/           # Default home components
├── Cosmetic1/       # Cosmetic-specific
├── Jewelry/         # Jewelry-specific
├── Furniture/       # Furniture-specific
├── Organic/         # Organic products
├── Pet/            # Pet supplies
├── Toys/           # Toys & kids
├── Watch/          # Watches
├── Yoga/           # Yoga & fitness
└── Underwear/      # Lingerie
```

### Naming Conventions
- **Components**: PascalCase (e.g., `ProductCard`)
- **Files**: PascalCase (e.g., `ProductCard.tsx`)
- **Props**: camelCase (e.g., `productData`)
- **CSS Classes**: kebab-case (e.g., `product-card`)

## 🔄 Data Flow Patterns

### Product Data Flow
1. **Data Source**: `src/data/Product.json`
2. **Type Definition**: `src/type/ProductType.tsx`
3. **Component Props**: Passed down from pages
4. **State Management**: Context for cart/wishlist
5. **User Actions**: Add to cart, wishlist, compare

### Page Structure Pattern
```typescript
// Standard homepage pattern
export default function HomePage() {
    return (
        <>
            <TopNavOne props="style-one bg-black" slogan="..." />
            <div id="header" className='relative w-full'>
                <MenuOne props="bg-transparent" />
                <SliderOne />
            </div>
            <WhatNewOne data={productData} start={0} limit={4} />
            <Collection />
            <TabFeatures data={productData} start={0} limit={6} />
            <Banner />
            <Benefit props="md:py-20 py-10" />
            <Testimonial data={testimonialData} limit={6} />
            <Instagram />
            <Brand />
            <Footer />
            <ModalNewsletter />
        </>
    )
}
```

## 🎨 Styling Guidelines

### SCSS + TailwindCSS Hybrid
- **Global Styles**: SCSS for complex styling
- **Component Styles**: TailwindCSS classes
- **Custom Properties**: CSS variables for colors
- **Responsive**: TailwindCSS responsive utilities

### Class Naming Pattern
```typescript
// Component wrapper with props
<div className={`component-name ${props}`}>
    {/* Content */}
</div>

// Conditional classes
<button className={`btn ${isActive ? 'active' : 'inactive'}`}>
    {/* Button content */}
</button>
```

## 🚀 Development Commands

```bash
# Development
npm run dev          # Start dev server (localhost:3000)
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# File watching
npm run dev -- --watch  # Watch mode
```

## 📁 Key Files to Understand

### Essential Files
- `src/app/layout.tsx` - Root layout with providers
- `src/app/page.tsx` - Default homepage
- `src/context/CartContext.tsx` - Cart state management
- `src/type/ProductType.tsx` - Product data structure
- `src/data/Product.json` - Product data
- `tailwind.config.ts` - TailwindCSS configuration

### Component Examples
- `src/components/Product/Product.tsx` - Product card component
- `src/components/Modal/ModalCart.tsx` - Cart modal
- `src/components/Header/Menu/MenuOne.tsx` - Navigation menu

## 🔍 Common Patterns

### Product Card Pattern
```typescript
const ProductCard = ({ data, style }) => {
    const { addToCart } = useCart()
    const { addToWishlist } = useWishlist()
    
    return (
        <div className="product-card">
            <Image src={data.thumbImage[0]} alt={data.name} />
            <h3>{data.name}</h3>
            <div className="price">
                <span className="current">${data.price}</span>
                {data.sale && <span className="original">${data.originPrice}</span>}
            </div>
            <button onClick={() => addToCart(data)}>Add to Cart</button>
        </div>
    )
}
```

### Modal Pattern
```typescript
const Modal = ({ isOpen, onClose, children }) => {
    if (!isOpen) return null
    
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                {children}
            </div>
        </div>
    )
}
```

## 🎯 Development Tips

### For AI Assistants
1. **Always check existing patterns** before creating new components
2. **Use TypeScript interfaces** for all props
3. **Follow the naming conventions** established in the project
4. **Leverage existing contexts** for state management
5. **Use TailwindCSS classes** for styling
6. **Maintain responsive design** principles
7. **Follow the component structure** patterns

### Code Quality
- **TypeScript**: Always use proper typing
- **ESLint**: Follow the configured rules
- **Performance**: Use React.memo for expensive components
- **Accessibility**: Include proper ARIA labels
- **SEO**: Use semantic HTML and proper meta tags

## 📊 Project Statistics

- **Total Components**: 200+ reusable components
- **Homepage Variations**: 20+
- **Shop Variations**: 8+
- **Product Detail Variations**: 10+
- **Niche Support**: 11 different industries
- **Image Assets**: 1000+ images
- **TypeScript Coverage**: 100%
- **Responsive Design**: Mobile-first approach

## 💎 Jewelry Website Specific Guide

### Jewelry Homepage Structure
The jewelry website is located at `/src/app/homepages/jewelry/page.tsx` and uses these specific components:

```typescript
// Jewelry Homepage Components
import TopNavThree from '@/components/Header/TopNav/TopNavThree'      // White header style
import MenuJewelry from '@/components/Header/Menu/MenuJewelry'        // Jewelry-specific navigation
import BannerTop from '@/components/Home3/BannerTop'                  // Top banner
import SliderJewelry from '@/components/Slider/SliderJewelry'         // Jewelry slider
import Quote from '@/components/Jewelry/Quote'                        // Customer quote
import Collection from '@/components/Jewelry/Collection'              // Category collection
import Lookbook from '@/components/Jewelry/Lookbook'                  // Lookbook section
import TabFeatures from '@/components/Jewelry/TabFeatures'            // Product tabs
import FeaturedProduct from '@/components/Jewelry/FeaturedProduct'    // Featured products
import Newsletter from '@/components/Home4/Newsletter'                // Newsletter signup
import Benefit from '@/components/Jewelry/Benefit'                    // Benefits section
import Instagram from '@/components/Jewelry/Instagram'                // Instagram feed
```

### Jewelry-Specific Components Location
```
src/components/Jewelry/
├── Benefit.tsx           # Benefits/features section
├── Collection.tsx        # Category collection grid
├── FeaturedProduct.tsx   # Featured products display
├── Instagram.tsx         # Instagram integration
├── Lookbook.tsx          # Lookbook/portfolio section
├── Quote.tsx             # Customer testimonial quote
└── TabFeatures.tsx       # Product tabs (best sellers, on sale, new)
```

### Jewelry Design Characteristics
- **Color Scheme**: White header with black accents
- **Typography**: Elegant, luxury-focused
- **Layout**: Clean, minimalist design
- **Navigation**: Jewelry-specific menu with categories
- **Products**: Filtered by `category === 'jewelry'`

### Key Jewelry Features
1. **Category Collection**: Rings, Necklaces, Earrings with product counts
2. **Product Filtering**: Best sellers, on sale, new arrivals
3. **Lookbook Section**: Visual portfolio of jewelry
4. **Customer Quote**: Testimonial section
5. **Instagram Integration**: Social media showcase
6. **Luxury Slider**: High-end product presentation

### Editing Jewelry Website

#### 1. **Change Jewelry Categories**
Edit `/src/components/Jewelry/Collection.tsx`:
```typescript
// Update category data
const categories = [
    { name: 'Rings', count: 15, image: '/images/collection/category-jewelry1.png' },
    { name: 'Necklaces', count: 7, image: '/images/collection/category-jewelry2.png' },
    { name: 'Earrings', count: 12, image: '/images/collection/category-jewelry3.png' }
]
```

#### 2. **Update Product Data**
Edit `/src/data/Product.json` and filter by `category: "jewelry"`:
```json
{
    "id": "jewelry-1",
    "category": "jewelry",
    "type": "ring",
    "name": "Diamond Ring",
    "price": 299,
    "originPrice": 399,
    "sale": true,
    "new": false
}
```

#### 3. **Modify Slider Content**
Edit `/src/components/Slider/SliderJewelry.tsx`:
```typescript
// Update slider slides
<SwiperSlide>
    <div className="text-content">
        <div className="text-sub-display">Sale! Up To 50% Off!</div>
        <div className="text-display">Your Custom Jewelry Message</div>
        <Link href='/shop/breadcrumb-img' className="button-main">Shop Now</Link>
    </div>
</SwiperSlide>
```

#### 4. **Update Navigation Menu**
Edit `/src/components/Header/Menu/MenuJewelry.tsx`:
- Modify navigation items
- Update category links
- Change search functionality

#### 5. **Customize Product Tabs**
Edit `/src/components/Jewelry/TabFeatures.tsx`:
```typescript
// Update tab categories
{['best sellers', 'on sale', 'new arrivals'].map((item, index) => (
    <div key={index} onClick={() => handleTabClick(item)}>
        {item}
    </div>
))}
```

### Jewelry-Specific Styling
```scss
// Jewelry-specific styles
.jewelry-luxury {
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
}

.jewelry-product-card {
    border: 1px solid #e9ecef;
    border-radius: 12px;
    transition: all 0.3s ease;
    
    &:hover {
        box-shadow: 0 8px 25px rgba(0,0,0,0.1);
        transform: translateY(-2px);
    }
}
```

### Development Workflow for Jewelry Site

1. **Start Development Server**:
   ```bash
   cd anvogue
   npm run dev
   ```

2. **Access Jewelry Homepage**:
   ```
   http://localhost:3000/homepages/jewelry
   ```

3. **Make Changes**:
   - Edit components in `/src/components/Jewelry/`
   - Update data in `/src/data/Product.json`
   - Modify styles in `/src/styles/`

4. **Test Responsiveness**:
   - Mobile: 320px - 768px
   - Tablet: 768px - 1024px
   - Desktop: 1024px+

### Common Jewelry Customizations

#### Add New Jewelry Category
1. Add to `Collection.tsx` component
2. Update product data with new category
3. Add category images to `/public/images/collection/`
4. Update navigation menu

#### Modify Product Display
1. Edit `TabFeatures.tsx` for product grid
2. Update `FeaturedProduct.tsx` for featured section
3. Customize product cards in `/src/components/Product/Product.tsx`

#### Update Branding
1. Change logo in header components
2. Update color scheme in `tailwind.config.ts`
3. Modify typography in global styles

---

**Last Updated**: January 2025
**Version**: 0.1.0
**Maintainer**: AI Development Team

> This guide should be referenced when making any changes to the Anvogue project to ensure consistency and maintainability.
