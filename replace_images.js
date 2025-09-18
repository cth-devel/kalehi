const https = require('https');
const fs = require('fs');
const path = require('path');

// Free image sources with specific dimensions
const imageSources = {
  // Hero Slider Images (1920x820)
  'slider/bg-jewelry1-1.png': 'https://picsum.photos/1920/820?random=1',
  'slider/bg-jewelry1-2.png': 'https://picsum.photos/1920/820?random=2', 
  'slider/bg-jewelry1-3.png': 'https://picsum.photos/1920/820?random=3',
  
  // Collection Images (300x400)
  'collection/category-jewelry1.png': 'https://picsum.photos/300/400?random=4',
  'collection/category-jewelry2.png': 'https://picsum.photos/300/400?random=5',
  'collection/category-jewelry3.png': 'https://picsum.photos/300/400?random=6',
  
  // Lookbook Images (470x470)
  'banner/lookbook-jewelry1.png': 'https://picsum.photos/470/470?random=7',
  'banner/lookbook-jewelry2.png': 'https://picsum.photos/470/470?random=8',
  
  // Instagram Images (480x480)
  'instagram/jewelry1.png': 'https://picsum.photos/480/480?random=9',
  'instagram/jewelry2.png': 'https://picsum.photos/480/480?random=10',
  'instagram/jewelry3.png': 'https://picsum.photos/480/480?random=11',
  'instagram/jewelry4.png': 'https://picsum.photos/480/480?random=12',
  'instagram/jewelry5.png': 'https://picsum.photos/480/480?random=13',
  'instagram/jewelry6.png': 'https://picsum.photos/480/480?random=14',
  
  // Brand Logos (150x44)
  'brand/1.png': 'https://picsum.photos/150/44?random=15',
  'brand/2.png': 'https://picsum.photos/150/44?random=16',
  'brand/3.png': 'https://picsum.photos/150/44?random=17',
  'brand/4.png': 'https://picsum.photos/150/44?random=18',
  'brand/5.png': 'https://picsum.photos/150/44?random=19',
  'brand/6.png': 'https://picsum.photos/150/44?random=20',
  
  // Product Images (1000x1000)
  'product/1000x1000.png': 'https://picsum.photos/1000/1000?random=21',
  
  // About Us Images (410x550)
  'other/about-us1.png': 'https://picsum.photos/410/550?random=22',
  'other/about-us2.png': 'https://picsum.photos/410/550?random=23',
  'other/about-us3.png': 'https://picsum.photos/410/550?random=24',
  
  // Store List Image (645x440)
  'other/store-list-office1.png': 'https://picsum.photos/645/440?random=25'
};

// Function to download image with redirect handling
function downloadImage(url, filePath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filePath);
    
    const request = https.get(url, (response) => {
      // Handle redirects
      if (response.statusCode === 302 || response.statusCode === 301) {
        const redirectUrl = response.headers.location;
        if (redirectUrl) {
          console.log(`🔄 Redirecting to: ${redirectUrl}`);
          return downloadImage(redirectUrl, filePath).then(resolve).catch(reject);
        }
      }
      
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download ${url}: ${response.statusCode}`));
        return;
      }
      
      response.pipe(file);
      
      file.on('finish', () => {
        file.close();
        console.log(`✅ Downloaded: ${filePath}`);
        resolve();
      });
      
      file.on('error', (err) => {
        fs.unlink(filePath, () => {}); // Delete the file on error
        reject(err);
      });
    });
    
    request.on('error', (err) => {
      reject(err);
    });
  });
}

// Function to ensure directory exists
function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

// Main function to replace all images
async function replaceImages() {
  console.log('🔄 Starting image replacement process...\n');
  
  const baseDir = path.join(__dirname, 'public', 'images');
  
  for (const [relativePath, url] of Object.entries(imageSources)) {
    try {
      const fullPath = path.join(baseDir, relativePath);
      const dirPath = path.dirname(fullPath);
      
      // Ensure directory exists
      ensureDir(dirPath);
      
      // Download and replace image
      await downloadImage(url, fullPath);
      
      // Add small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 500));
      
    } catch (error) {
      console.error(`❌ Error downloading ${relativePath}:`, error.message);
    }
  }
  
  console.log('\n🎉 Image replacement completed!');
  console.log('\n📋 Summary of replaced images:');
  console.log('├── Hero Slider: 3 images (1920x820)');
  console.log('├── Collection: 3 images (300x400)');
  console.log('├── Lookbook: 2 images (470x470)');
  console.log('├── Instagram: 6 images (480x480)');
  console.log('├── Brand Logos: 6 images (150x44)');
  console.log('├── Product: 1 image (1000x1000)');
  console.log('├── About Us: 3 images (410x550)');
  console.log('└── Store List: 1 image (645x440)');
  console.log('\nTotal: 25 images replaced with free online sources');
}

// Run the replacement
replaceImages().catch(console.error);
