#!/bin/bash

echo "🔄 Starting image replacement process..."
echo ""

# Create directories if they don't exist
mkdir -p public/images/slider
mkdir -p public/images/collection
mkdir -p public/images/banner
mkdir -p public/images/instagram
mkdir -p public/images/brand
mkdir -p public/images/product
mkdir -p public/images/other

# Hero Slider Images (1920x820)
echo "📸 Downloading Hero Slider images..."
curl -L "https://picsum.photos/1920/820?random=1" -o "public/images/slider/bg-jewelry1-1.png" -s
curl -L "https://picsum.photos/1920/820?random=2" -o "public/images/slider/bg-jewelry1-2.png" -s
curl -L "https://picsum.photos/1920/820?random=3" -o "public/images/slider/bg-jewelry1-3.png" -s
echo "✅ Hero Slider: 3 images (1920x820)"

# Collection Images (300x400)
echo "📸 Downloading Collection images..."
curl -L "https://picsum.photos/300/400?random=4" -o "public/images/collection/category-jewelry1.png" -s
curl -L "https://picsum.photos/300/400?random=5" -o "public/images/collection/category-jewelry2.png" -s
curl -L "https://picsum.photos/300/400?random=6" -o "public/images/collection/category-jewelry3.png" -s
echo "✅ Collection: 3 images (300x400)"

# Lookbook Images (470x470)
echo "📸 Downloading Lookbook images..."
curl -L "https://picsum.photos/470/470?random=7" -o "public/images/banner/lookbook-jewelry1.png" -s
curl -L "https://picsum.photos/470/470?random=8" -o "public/images/banner/lookbook-jewelry2.png" -s
echo "✅ Lookbook: 2 images (470x470)"

# Instagram Images (480x480)
echo "📸 Downloading Instagram images..."
curl -L "https://picsum.photos/480/480?random=9" -o "public/images/instagram/jewelry1.png" -s
curl -L "https://picsum.photos/480/480?random=10" -o "public/images/instagram/jewelry2.png" -s
curl -L "https://picsum.photos/480/480?random=11" -o "public/images/instagram/jewelry3.png" -s
curl -L "https://picsum.photos/480/480?random=12" -o "public/images/instagram/jewelry4.png" -s
curl -L "https://picsum.photos/480/480?random=13" -o "public/images/instagram/jewelry5.png" -s
curl -L "https://picsum.photos/480/480?random=14" -o "public/images/instagram/jewelry6.png" -s
echo "✅ Instagram: 6 images (480x480)"

# Brand Logos (150x44)
echo "📸 Downloading Brand logos..."
curl -L "https://picsum.photos/150/44?random=15" -o "public/images/brand/1.png" -s
curl -L "https://picsum.photos/150/44?random=16" -o "public/images/brand/2.png" -s
curl -L "https://picsum.photos/150/44?random=17" -o "public/images/brand/3.png" -s
curl -L "https://picsum.photos/150/44?random=18" -o "public/images/brand/4.png" -s
curl -L "https://picsum.photos/150/44?random=19" -o "public/images/brand/5.png" -s
curl -L "https://picsum.photos/150/44?random=20" -o "public/images/brand/6.png" -s
echo "✅ Brand Logos: 6 images (150x44)"

# Product Images (1000x1000)
echo "📸 Downloading Product images..."
curl -L "https://picsum.photos/1000/1000?random=21" -o "public/images/product/1000x1000.png" -s
echo "✅ Product: 1 image (1000x1000)"

# About Us Images (410x550)
echo "📸 Downloading About Us images..."
curl -L "https://picsum.photos/410/550?random=22" -o "public/images/other/about-us1.png" -s
curl -L "https://picsum.photos/410/550?random=23" -o "public/images/other/about-us2.png" -s
curl -L "https://picsum.photos/410/550?random=24" -o "public/images/other/about-us3.png" -s
echo "✅ About Us: 3 images (410x550)"

# Store List Image (645x440)
echo "📸 Downloading Store List image..."
curl -L "https://picsum.photos/645/440?random=25" -o "public/images/other/store-list-office1.png" -s
echo "✅ Store List: 1 image (645x440)"

echo ""
echo "🎉 Image replacement completed!"
echo ""
echo "📋 Summary of replaced images:"
echo "├── Hero Slider: 3 images (1920x820)"
echo "├── Collection: 3 images (300x400)"
echo "├── Lookbook: 2 images (470x470)"
echo "├── Instagram: 6 images (480x480)"
echo "├── Brand Logos: 6 images (150x44)"
echo "├── Product: 1 image (1000x1000)"
echo "├── About Us: 3 images (410x550)"
echo "└── Store List: 1 image (645x440)"
echo ""
echo "Total: 25 images replaced with free online sources"
echo ""
echo "🔍 Verifying image dimensions..."
echo ""

# Verify dimensions
echo "Hero Slider images:"
file public/images/slider/bg-jewelry1-*.png | head -3

echo ""
echo "Collection images:"
file public/images/collection/category-jewelry*.png | head -3

echo ""
echo "Lookbook images:"
file public/images/banner/lookbook-jewelry*.png | head -2

echo ""
echo "Instagram images:"
file public/images/instagram/jewelry*.png | head -3

echo ""
echo "Brand logos:"
file public/images/brand/*.png | head -3

echo ""
echo "Product images:"
file public/images/product/1000x1000.png

echo ""
echo "About Us images:"
file public/images/other/about-us*.png | head -3

echo ""
echo "Store List image:"
file public/images/other/store-list-office1.png

echo ""
echo "✅ All images downloaded successfully!"
