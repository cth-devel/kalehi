const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Function to update currency in a file
function updateCurrencyInFile(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        let modified = false;

        // Replace ${price}.00 with ₹{price.toLocaleString()}
        if (content.includes('${') && content.includes('.00')) {
            content = content.replace(/\$\{([^}]+)\.price\}\.00/g, '₹{$1.price.toLocaleString()}');
            modified = true;
        }

        // Replace ${data.price}.00 with ₹{data.price.toLocaleString()}
        if (content.includes('${data.price}.00')) {
            content = content.replace(/\$\{data\.price\}\.00/g, '₹{data.price.toLocaleString()}');
            modified = true;
        }

        // Replace ${product.price}.00 with ₹{product.price.toLocaleString()}
        if (content.includes('${product.price}.00')) {
            content = content.replace(/\$\{product\.price\}\.00/g, '₹{product.price.toLocaleString()}');
            modified = true;
        }

        // Replace ${productMain.price}.00 with ₹{productMain.price.toLocaleString()}
        if (content.includes('${productMain.price}.00')) {
            content = content.replace(/\$\{productMain\.price\}\.00/g, '₹{productMain.price.toLocaleString()}');
            modified = true;
        }

        // Replace ${selectedProduct?.price}.00 with ₹{selectedProduct?.price.toLocaleString()}
        if (content.includes('${selectedProduct?.price}.00')) {
            content = content.replace(/\$\{selectedProduct\?\.price\}\.00/g, '₹{selectedProduct?.price.toLocaleString()}');
            modified = true;
        }

        // Replace ${item.price}.00 with ₹{item.price.toLocaleString()}
        if (content.includes('${item.price}.00')) {
            content = content.replace(/\$\{item\.price\}\.00/g, '₹{item.price.toLocaleString()}');
            modified = true;
        }

        if (modified) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`✅ Updated: ${filePath}`);
            return true;
        }
        return false;
    } catch (error) {
        console.error(`❌ Error updating ${filePath}:`, error.message);
        return false;
    }
}

// Find all TypeScript/JavaScript files in components directory
const pattern = 'src/components/**/*.{ts,tsx,js,jsx}';
const files = glob.sync(pattern);

console.log('🔄 Updating currency symbols from $ to ₹...\n');

let updatedFiles = 0;
files.forEach(file => {
    if (updateCurrencyInFile(file)) {
        updatedFiles++;
    }
});

console.log(`\n🎉 Currency update completed!`);
console.log(`📊 Updated ${updatedFiles} files`);
