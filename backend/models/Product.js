const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String },
    baseImage: { type: String, required: true },
    priceRange: {
        min: { type: Number },
        max: { type: Number }
    },
    tags: [{ type: String }],
    brand: { type: String },
    rating: { type: Number, default: 5 }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Virtual for variants to allow easy population
productSchema.virtual('variants', {
    ref: 'Variant',
    localField: '_id',
    foreignField: 'productId'
});

module.exports = mongoose.model('Product', productSchema);
