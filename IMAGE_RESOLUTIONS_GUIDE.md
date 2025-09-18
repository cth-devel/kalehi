# 📸 **IMAGE RESOLUTIONS GUIDE - JEWELRY WEBSITE**

## 🏠 **HOMEPAGE SECTIONS**

### **1. Hero Slider Section**
**Component**: `SliderJewelry.tsx`  
**Location**: `/src/components/Slider/SliderJewelry.tsx`  
**Images Required**: 3 slides


| Image | Resolution | Aspect Ratio | Usage |
|-------|------------|--------------|-------|
| `bg-jewelry1-1.png` | **1920x820** | 2.34:1 | Slide 1 - Artisan Crafted Jewelry |
| `bg-jewelry1-2.png` | **1920x820** | 2.34:1 | Slide 2 - Premium Diamond Collection |
| `bg-jewelry1-3.png` | **1920x820** | 2.34:1 | Slide 3 - Luxury Jewelry Collection |

**Container Height**: 820px (2xl), 740px (xl), 680px (lg), 580px (md), 500px (sm), 420px (mobile)

**📝 NOTE**: Code specifies 2560x1080, but actual display is 1920x820. Use 1920x820 for optimal display.

---

### **2. Collection Section**
**Component**: `Collection.tsx`  
**Location**: `/src/components/Jewelry/Collection.tsx`  
**Images Required**: 3 category images

| Image | Resolution | Aspect Ratio | Usage |
|-------|------------|--------------|-------|
| `category-jewelry1.png` | **300x400** | 3:4 | Rings Category |
| `category-jewelry2.png` | **300x400** | 3:4 | Necklaces Category |
| `category-jewelry3.png` | **300x400** | 3:4 | Earrings Category |

**Grid Layout**: 4 columns (lg), 2 columns (mobile)

---

### **3. Lookbook Section**
**Component**: `Lookbook.tsx`  
**Location**: `/src/components/Jewelry/Lookbook.tsx`  
**Images Required**: 2 lookbook images

| Image | Resolution | Aspect Ratio | Usage |
|-------|------------|--------------|-------|
| `lookbook-jewelry1.png` | **470x470** | 1:1 | Lookbook Image 1 |
| `lookbook-jewelry2.png` | **470x470** | 1:1 | Lookbook Image 2 |

**Grid Layout**: 2 columns (sm), 1 column (mobile)

---

### **4. Tab Features Section**
**Component**: `TabFeatures.tsx`  
**Location**: `/src/components/Jewelry/TabFeatures.tsx`  
**Images Required**: Product images (4 products)

| Image Type | Resolution | Aspect Ratio | Usage |
|------------|------------|--------------|-------|
| Product Images | **1000x1000** | 1:1 | Product thumbnails |
| Color Variations | **1000x1000** | 1:1 | Color swatches |

**Grid Layout**: 4 columns (lg), 2 columns (mobile)

---

### **5. Featured Product Section**
**Component**: `FeaturedProduct.tsx`  
**Location**: `/src/components/Jewelry/FeaturedProduct.tsx`  
**Images Required**: 1 featured product

| Image | Resolution | Aspect Ratio | Usage |
|-------|------------|--------------|-------|
| Featured Product | **1000x1000** | 1:1 | Main featured product image |

**Layout**: 2 columns (lg), 1 column (mobile)

---

### **6. Instagram Section**
**Component**: `Instagram.tsx`  
**Location**: `/src/components/Jewelry/Instagram.tsx`  
**Images Required**: 6 Instagram images

| Image | Resolution | Aspect Ratio | Usage |
|-------|------------|--------------|-------|
| `jewelry1.png` | **480x480** | 1:1 | Instagram post 1 |
| `jewelry2.png` | **480x480** | 1:1 | Instagram post 2 |
| `jewelry3.png` | **480x480** | 1:1 | Instagram post 3 |
| `jewelry4.png` | **480x480** | 1:1 | Instagram post 4 |
| `jewelry5.png` | **480x480** | 1:1 | Instagram post 5 |
| `jewelry6.png` | **480x480** | 1:1 | Instagram post 6 |

**Slider Layout**: 6 slides (desktop), 5 slides (992px), 4 slides (680px), 3 slides (576px), 2 slides (mobile)

---

### **7. Brand Section**
**Component**: `Brand.tsx`  
**Location**: `/src/components/Brand/Brand.tsx`  
**Images Required**: 6 brand logos

| Image | Resolution | Aspect Ratio | Usage |
|-------|------------|--------------|-------|
| `1.png` | **150x44** | 3.4:1 | Brand logo 1 |
| `2.png` | **150x44** | 3.4:1 | Brand logo 2 |
| `3.png` | **150x44** | 3.4:1 | Brand logo 3 |
| `4.png` | **150x44** | 3.4:1 | Brand logo 4 |
| `5.png` | **150x44** | 3.4:1 | Brand logo 5 |
| `6.png` | **150x44** | 3.4:1 | Brand logo 6 |

**Grid Layout**: 6 columns (lg), 4 columns (md), 2 columns (mobile)

---

## 🛍️ **SHOP PAGES**

### **8. Product Grid (Shop Pages)**
**Component**: `Product.tsx`  
**Location**: `/src/components/Product/Product.tsx`  
**Images Required**: Product images

| Image Type | Resolution | Aspect Ratio | Usage |
|------------|------------|--------------|-------|
| Product Thumbnails | **500x500** | 1:1 | Product grid images |
| Color Variations | **500x500** | 1:1 | Color swatches |

**Grid Layout**: 4 columns (lg), 3 columns (md), 2 columns (sm), 1 column (mobile)

---

### **9. Product Detail Pages**
**Component**: `Default.tsx`, `Sale.tsx`, `Sidebar.tsx`, etc.  
**Location**: `/src/components/Product/Detail/`  
**Images Required**: Product detail images

| Image Type | Resolution | Aspect Ratio | Usage |
|------------|------------|--------------|-------|
| Main Product Images | **1000x1000** | 1:1 | Product detail main images |
| Thumbnail Images | **1000x1000** | 1:1 | Product detail thumbnails |
| Color Variations | **1000x1000** | 1:1 | Color swatches |

**Layout**: 2 columns (lg), 1 column (mobile)

---

### **10. Product Quick View Modal**
**Component**: `ModalQuickview.tsx`  
**Location**: `/src/components/Modal/ModalQuickview.tsx`  
**Images Required**: Product images

| Image Type | Resolution | Aspect Ratio | Usage |
|------------|------------|--------------|-------|
| Product Images | **1500x2000** | 3:4 | Quick view product images |

**Layout**: Modal popup with image gallery

---

## 📄 **INNER PAGES**

### **11. About Us Page**
**Component**: `AboutUs`  
**Location**: `/src/app/pages/about/page.tsx`  
**Images Required**: 3 about us images

| Image | Resolution | Aspect Ratio | Usage |
|-------|------------|--------------|-------|
| `about-us1.png` | **410x550** | 0.75:1 | About us image 1 |
| `about-us2.png` | **410x550** | 0.75:1 | About us image 2 |
| `about-us3.png` | **410x550** | 0.75:1 | About us image 3 |

**Grid Layout**: 3 columns (sm), 1 column (mobile)

---

### **12. Store List Page**
**Component**: `StoreList`  
**Location**: `/src/app/pages/store-list/page.tsx`  
**Images Required**: 1 store image

| Image | Resolution | Aspect Ratio | Usage |
|-------|------------|--------------|-------|
| `store-list-office1.png` | **645x440** | 1.47:1 | Store office image |

**Layout**: 2 columns (lg), 1 column (mobile)

---

### **13. Blog Detail Pages**
**Component**: `BlogDetailOne`, `BlogDetailTwo`  
**Location**: `/src/app/blog/detail1/page.tsx`, `/src/app/blog/detail2/page.tsx`  
**Images Required**: Blog images

| Image Type | Resolution | Aspect Ratio | Usage |
|------------|------------|--------------|-------|
| Main Blog Image | **5000x4000** | 5:4 | Blog hero image |
| Sub Images | **3000x2000** | 3:2 | Blog content images |

**Layout**: 2 columns (sm), 1 column (mobile)

---

### **14. Compare Page**
**Component**: `Compare`  
**Location**: `/src/app/compare/page.tsx`  
**Images Required**: Product comparison images

| Image Type | Resolution | Aspect Ratio | Usage |
|------------|------------|--------------|-------|
| Product Images | **1000x1500** | 2:3 | Comparison product images |

**Layout**: Horizontal comparison table

---

## 🎨 **GENERAL IMAGE GUIDELINES**

### **Image Quality Standards**
- **Format**: PNG for logos/icons, JPG for photos
- **Quality**: High resolution, optimized for web
- **Compression**: Optimized for fast loading
- **Alt Text**: Descriptive alt text for accessibility

### **Responsive Considerations**
- **Retina Displays**: 2x resolution for high-DPI screens
- **Mobile Optimization**: Compressed versions for mobile
- **Lazy Loading**: Implemented for better performance

### **File Naming Convention**
```
/images/
├── slider/
│   ├── bg-jewelry1-1.png
│   ├── bg-jewelry1-2.png
│   └── bg-jewelry1-3.png
├── collection/
│   ├── category-jewelry1.png
│   ├── category-jewelry2.png
│   └── category-jewelry3.png
├── banner/
│   ├── lookbook-jewelry1.png
│   └── lookbook-jewelry2.png
├── instagram/
│   ├── jewelry1.png
│   ├── jewelry2.png
│   ├── jewelry3.png
│   ├── jewelry4.png
│   ├── jewelry5.png
│   └── jewelry6.png
├── brand/
│   ├── 1.png
│   ├── 2.png
│   ├── 3.png
│   ├── 4.png
│   ├── 5.png
│   └── 6.png
├── product/
│   └── 1000x1000.png (placeholder)
├── other/
│   ├── about-us1.png
│   ├── about-us2.png
│   ├── about-us3.png
│   └── store-list-office1.png
```

### **Performance Optimization**
- **WebP Format**: Use WebP for better compression
- **Lazy Loading**: Implement for below-the-fold images
- **CDN**: Consider using a CDN for image delivery
- **Caching**: Proper cache headers for images

---

## 📱 **MOBILE RESPONSIVENESS**

### **Breakpoints**
- **Mobile**: 320px - 640px
- **Tablet**: 641px - 1024px
- **Desktop**: 1025px - 1440px
- **Large Desktop**: 1441px+

### **Image Scaling**
- **Mobile**: 1x resolution
- **Tablet**: 1.5x resolution
- **Desktop**: 2x resolution
- **Large Desktop**: 2x resolution

---

## ✅ **CHECKLIST FOR DESIGNERS**

### **Before Uploading Images**
- [ ] Correct resolution for each section
- [ ] Proper aspect ratio maintained
- [ ] High quality, web-optimized
- [ ] Descriptive file names
- [ ] Alt text prepared
- [ ] Mobile-friendly versions created
- [ ] Retina display compatibility

### **After Uploading Images**
- [ ] Test on all devices
- [ ] Check loading performance
- [ ] Verify responsive behavior
- [ ] Test lazy loading
- [ ] Check accessibility compliance

---

## 🚀 **QUICK REFERENCE**

| Section | Primary Resolution | Aspect Ratio | Count |
|---------|-------------------|--------------|-------|
| Hero Slider | 1920x820 | 2.34:1 | 3 |
| Collection | 300x400 | 3:4 | 3 |
| Lookbook | 470x470 | 1:1 | 2 |
| Products | 1000x1000 | 1:1 | 8+ |
| Instagram | 480x480 | 1:1 | 6 |
| Brand Logos | 150x44 | 3.4:1 | 6 |
| About Us | 410x550 | 0.75:1 | 3 |
| Store List | 645x440 | 1.47:1 | 1 |
| Blog Images | 3000x2000 | 3:2 | 2+ |

---

**Total Images Required**: 35+ images across all sections
**Total File Size**: ~50-100MB (optimized)
**Loading Strategy**: Lazy loading for below-the-fold images
**CDN Recommended**: Yes, for better performance
