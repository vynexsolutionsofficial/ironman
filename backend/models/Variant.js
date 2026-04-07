const mongoose = require('mongoose');

const variantSchema = new mongoose.Schema({
    productId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Product', 
        required: true 
    },
    name: { type: String, required: true }, // e.g., Basic, Pro, Elite
    price: { type: Number, required: true },
    images: [{ type: String }],
    specifications: { type: mongoose.Schema.Types.Mixed }, // JSON object for dynamic specs
    stock: { type: Number, default: 0 },
    badge: { type: String }, // e.g., "BEST SELLER", "NEW"
    sku: { type: String }
}, {
    timestamps: true
});

module.exports = mongoose.model('Variant', variantSchema);
