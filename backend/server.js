const express = require('express');
const cors = require('cors');
const path = require('path');
const jwt = require('jsonwebtoken');
const connectDB = require('./config/db');
const Product = require('./models/Product');
const Variant = require('./models/Variant');
const Order = require('./models/Order');
const fs = require('fs'); // Added for bulk processing if needed
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const SECRET_KEY = process.env.JWT_SECRET || 'IRONMAN_SECRET_BATTLE_KEY';

app.use(cors());
app.use(express.json());

// --- MASSIVE SEEDING LOGIC (300+ PRODUCTS) ---
const seedDatabase = async () => {
    try {
        const productCount = await Product.countDocuments();
        if (productCount === 0) {
            console.log('📦 ARMORY EMPTY. DEPLOYING 300+ HIGH-PERFORMANCE PRODUCT NODES...');
            
            const categories = ['TREADMILLS', 'RACKS', 'BARS', 'WEIGHTS', 'BENCHES', 'ACCESSORIES'];
            const brands = ['IRONMAN PRO', 'ELITE FORCE', 'TITANIUM', 'STEALTH GEN 2'];
            const variantTypes = ['BASIC', 'PRO', 'ELITE', 'SMART v2', 'COMMANDER'];

            for (let i = 1; i <= 300; i++) {
                const category = categories[Math.floor(Math.random() * categories.length)];
                const brand = brands[Math.floor(Math.random() * brands.length)];
                
                const product = await Product.create({
                    name: `${category.slice(0, -1)} ${brand} ${i}`,
                    category: category,
                    brand: brand,
                    description: `Professional-grade ${category.toLowerCase()} engineered for maximum performance. This industrial-strength gear is built to withstand extreme training sessions.`,
                    baseImage: `https://images.unsplash.com/photo-${1540000000000 + i}?q=80&w=2000&auto=format&fit=crop`,
                    tags: ['NEW', 'INDUSTRIAL', 'ELITE'],
                    rating: 4 + Math.random()
                });

                // Generate 3-5 variants per product
                const numVariants = 3 + Math.floor(Math.random() * 3);
                let minPrice = 1000000;
                let maxPrice = 0;

                for (let j = 1; j <= numVariants; j++) {
                    const vName = variantTypes[j - 1];
                    const price = (Math.floor(Math.random() * 500) + 100) * j;
                    
                    if (price < minPrice) minPrice = price;
                    if (price > maxPrice) maxPrice = price;

                    await Variant.create({
                        productId: product._id,
                        name: vName,
                        price: price,
                        images: [product.baseImage],
                        stock: Math.floor(Math.random() * 50),
                        badge: j === numVariants ? 'BEST SELLER' : j === 1 ? 'RECOMMENDED' : null,
                        specifications: {
                            'Build Material': '11-Gauge Structural Steel',
                            'Weight Capacity': `${150 + j * 50}kg`,
                            'Usage': category === 'TREADMILLS' ? 'Commercial' : 'Professional',
                            'Warranty': `${j} Years Full Cover`,
                            'Tech': j > 3 ? 'Bluetooth 5.0 + AI Tracking' : 'Standard Console'
                        }
                    });
                }

                // Update product with price range
                product.priceRange = { min: minPrice, max: maxPrice };
                await product.save();
            }

            console.log('✅ ARMORY STRATEGICALLY SEEDED WITH 300 PRODUCTS');
        }

        const orderCount = await Order.countDocuments();
        if (orderCount === 0) {
            const initialOrders = [
                { orderId: 'IR-2021', customer: 'JOHN WICK', items: 'Power Rack Pro (x1)', total: 1299, status: 'DEPLOYED', date: '2026-04-07' },
                { orderId: 'IR-2022', customer: 'TONY STARK', items: 'Ironman Barbell (x2)', total: 998, status: 'COMMISSIONED', date: '2026-04-07' }
            ];
            await Order.insertMany(initialOrders);
            console.log('✅ MISSIONS SEEDED SUCCESSFULLY');
        }
    } catch (error) {
        console.error('❌ SEEDING FAILURE:', error.message);
    }
};

// --- AUTH MIDDLEWARE ---
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(401).json({ message: 'UNAUTHORIZED ACCESS BLOCKED' });

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.status(403).json({ message: 'INVALID MISSION CREDENTIALS' });
        req.user = user;
        next();
    });
};

// --- ROUTES ---

// AUTH: LOGIN MOCK
app.post('/api/auth/login', (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === 'ironman2026') {
        const token = jwt.sign({ username, role: 'ADMIN' }, SECRET_KEY, { expiresIn: '8h' });
        return res.json({ token, user: { username, role: 'ADMIN' } });
    }
    res.status(401).json({ message: 'INVALID CREDENTIALS' });
});

// ADMIN: GET STATS
app.get('/api/admin/stats', authenticateToken, async (req, res) => {
    try {
        const productCount = await Product.countDocuments();
        const variantCount = await Variant.countDocuments();
        const lowStockCount = await Variant.countDocuments({ stock: { $lte: 5 } });
        const recentProducts = await Product.find().sort({ createdAt: -1 }).limit(5);

        res.json({
            totalProducts: productCount,
            totalVariants: variantCount,
            lowStock: lowStockCount,
            recentGear: recentProducts
        });
    } catch (error) {
        res.status(500).json({ message: 'INTELLIGENCE RETRIEVAL FAILURE' });
    }
});

// PRODUCTS: GET ALL
app.get('/api/products', async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.json(products);
    } catch (error) {
        console.error('API ERROR [GET /api/products]:', error.message);
        res.status(500).json({ message: 'COMMUNICATION ERROR WITH ARMORY', details: error.message });
    }
});

// PRODUCTS: GET SINGLE BY ID (AGGREGATED)
app.get('/api/products/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate('variants');
        if (!product) return res.status(404).json({ message: 'GEAR NOT FOUND IN REGISTRY' });
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'INTEL RETRIEVAL FAILURE', details: error.message });
    }
});

// PRODUCTS: ADD NEW (WITH VARIANTS)
app.post('/api/products', authenticateToken, async (req, res) => {
    try {
        const { name, category, description, baseImage, tags, brand, variants } = req.body;
        
        const product = await Product.create({
            name, category, description, baseImage, tags, brand
        });

        if (variants && variants.length > 0) {
            let minPrice = Infinity;
            let maxPrice = 0;

            const variantDocs = variants.map(v => {
                if (v.price < minPrice) minPrice = v.price;
                if (v.price > maxPrice) maxPrice = v.price;
                return { ...v, productId: product._id };
            });

            await Variant.insertMany(variantDocs);
            
            product.priceRange = { min: minPrice, max: maxPrice };
            await product.save();
        }

        res.status(201).json(product);
    } catch (error) {
        console.error('COMMISSION FAILURE:', error.message);
        res.status(400).json({ message: 'COMMISSION DATA REJECTED', details: error.message });
    }
});

// PRODUCTS: BULK UPLOAD CSV
app.post('/api/products/bulk', authenticateToken, async (req, res) => {
    try {
        const { csvData } = req.body; // Expecting raw CSV string
        if (!csvData) return res.status(400).json({ message: 'NO DATA RECEIVED' });

        const lines = csvData.split('\n');
        const headers = lines[0].split(',').map(h => h.trim());
        
        let count = 0;
        for (let i = 1; i < lines.length; i++) {
            if (!lines[i]) continue;
            const values = lines[i].split(',').map(v => v.trim());
            const row = {};
            headers.forEach((h, idx) => row[h] = values[idx]);

            // Simple logic: Find or Create Product -> Add Variant
            let product = await Product.findOne({ name: row['Product Name'] });
            if (!product) {
                product = await Product.create({
                    name: row['Product Name'],
                    category: row['Category'] || 'UNCATEGORIZED',
                    baseImage: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2000&auto=format&fit=crop',
                    brand: 'GENERIC'
                });
            }

            const variantPrice = Number(row['Price']) || 0;
            const variantStock = Number(row['Stock']) || 0;
            const specsStr = row['Specifications'] || '{}';
            let specs = {};
            try { specs = JSON.parse(specsStr.replace(/'/g, '"')); } catch(e) { /* ignore */ }

            await Variant.create({
                productId: product._id,
                name: row['Variant Name'] || 'STANDARD',
                price: variantPrice,
                stock: variantStock,
                specifications: specs
            });

            // Update price range
            const variants = await Variant.find({ productId: product._id });
            const prices = variants.map(v => v.price);
            product.priceRange = {
                min: Math.min(...prices),
                max: Math.max(...prices)
            };
            await product.save();
            count++;
        }

        res.json({ message: `STRATEGIC DEPLOYMENT SUCCESSFUL: ${count} VARIANTS LOGGED` });
    } catch (error) {
        console.error('BULK UPLOAD FAILURE:', error.message);
        res.status(500).json({ message: 'BULK DEPLOYMENT ABORTED', details: error.message });
    }
});

// PRODUCTS: DELETE
app.delete('/api/products/:id', authenticateToken, async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        // Cascading delete
        await Variant.deleteMany({ productId: req.params.id });
        res.json({ message: 'GEAR DECOMMISSIONED SUCCESSFULLY' });
    } catch (error) {
        res.status(404).json({ message: 'GEAR NOT FOUND IN REGISTRY' });
    }
});

// ORDERS: GET ALL
app.get('/api/orders', authenticateToken, async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'COMMUNICATION ERROR WITH LOGISTICS' });
    }
});

// ORDERS: UPDATE STATUS
app.patch('/api/orders/:id', authenticateToken, async (req, res) => {
    try {
        const order = await Order.findOneAndUpdate(
            { orderId: req.params.id }, 
            { status: req.body.status },
            { new: true }
        );
        if (order) return res.json(order);
        res.status(404).json({ message: 'ORDER NOT FOUND' });
    } catch (error) {
        res.status(400).json({ message: 'STATUS UPDATE REJECTED' });
    }
});

// --- SERVER INITIALIZATION ---
const startServer = async () => {
    try {
        await connectDB();
        await seedDatabase();
        app.listen(PORT, () => {
            console.log(`🚀 IRONMAN COMMAND CENTER ONLINE: PORT ${PORT}`);
        });
    } catch (error) {
        console.error('🚨 MISSION CRITICAL FAILURE: Server Startup Aborted');
        console.error(error.message);
        process.exit(1);
    }
};

startServer();
