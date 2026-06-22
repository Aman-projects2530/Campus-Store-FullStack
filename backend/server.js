const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000; // Backend server port 5000 par chalega

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// ==========================================================================
// 1. DATABASE CONNECTION (MongoDB)
// ==========================================================================
// Local MongoDB standard URL (Aap MongoDB Compass install karke direct connect kar sakte hain)
const mongoURI = 'mongodb://localhost:27017/kharagpur_college_store';

mongoose.connect(mongoURI)
.then(() => console.log('✅ MongoDB Database successfully connect ho gaya hai!'))
.catch((err) => console.error('❌ Database connection error:', err));

// ==========================================================================
// 2. DATABASE SCHEMA DESIGN (Data Ka Structure)
// ==========================================================================
const OrderSchema = new mongoose.Schema({
    orderId: { type: String, required: true, unique: true },
    studentName: { type: String, required: true },
    rollNumber: { type: String, required: true },
    hostelName: { type: String, required: true },
    items: { type: Array, required: true },
    amount: { type: String, required: true },
    status: { type: String, default: 'Pending' },
    createdAt: { type: Date, default: Date.now }
});

const Order = mongoose.model('Order', OrderSchema);

// ==========================================================================
// 3. API ENDPOINTS (Routes)
// ==========================================================================

// API A: Checkout Form se naya order database me save karne ke liye
app.post('/api/orders', async (req, res) => {
    try {
        const newOrder = new Order(req.body);
        await newOrder.save();
        res.status(201).json({ success: true, message: "Order database me successfully save ho gaya!" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error: Order save nahi ho paya.", error });
    }
});

// API B: Admin Panel ke liye saare orders database se nikal kar bhejna
app.get('/api/orders', async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 }); // Naye orders pehle dikhenge
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error: Orders fetch nahi ho paye." });
    }
});

// API C: Admin Panel par status update karne ke liye (Pending -> Completed)
app.put('/api/orders/:orderId', async (req, res) => {
    try {
        const { orderId } = req.params;
        await Order.findOneAndUpdate({ orderId: orderId }, { status: 'Completed' });
        res.status(200).json({ success: true, message: "Order Status update ho gaya!" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error: Status update fail." });
    }
});

// Server Listen
app.listen(PORT, () => {
    console.log(`🚀 Backend Server running at http://localhost:${PORT}`);
});