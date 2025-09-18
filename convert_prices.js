const fs = require('fs');
const path = require('path');

// USD to INR conversion rate (approximate)
const USD_TO_INR = 83;

const productDataPath = path.join(__dirname, 'src', 'data', 'Product.json');

fs.readFile(productDataPath, 'utf8', (err, data) => {
    if (err) {
        console.error('Error reading Product.json:', err);
        return;
    }

    try {
        let products = JSON.parse(data);

        products = products.map(product => {
            // Convert price from USD to INR
            if (product.price) {
                product.price = Math.round(product.price * USD_TO_INR);
            }
            // Convert originPrice from USD to INR
            if (product.originPrice) {
                product.originPrice = Math.round(product.originPrice * USD_TO_INR);
            }
            return product;
        });

        fs.writeFile(productDataPath, JSON.stringify(products, null, 2), 'utf8', (err) => {
            if (err) {
                console.error('Error writing updated Product.json:', err);
                return;
            }
            console.log('✅ All product prices converted from USD to INR');
            console.log('📊 Price conversion summary:');
            products.forEach(product => {
                console.log(`- ${product.name}: $${Math.round(product.price/USD_TO_INR)} → ₹${product.price}`);
            });
        });

    } catch (parseErr) {
        console.error('Error parsing Product.json:', parseErr);
    }
});
