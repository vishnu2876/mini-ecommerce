const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// POST /api/orders → place new order
router.post('/', async (req, res) => {
  try {
    const { items, total } = req.body;
    const order = new Order({ items, total });
    await order.save();
    res.status(201).json({ message: 'Order placed successfully', order });
  } catch (error) {
    res.status(500).json({ message: 'Error placing order', error });
  }
});

module.exports = router;
