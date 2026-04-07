const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    orderId: { type: String, required: true, unique: true },
    customer: { type: String, required: true },
    items: { type: String, required: true },
    total: { type: Number, required: true },
    status: { 
        type: String, 
        enum: ['PENDING', 'COMMISSIONED', 'DEPLOYED', 'DELIVERED'],
        default: 'PENDING'
    },
    date: { type: String, required: true }
}, {
    timestamps: true
});

module.exports = mongoose.model('Order', orderSchema);
