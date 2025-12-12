const express = require('express');
const router = express.Router();

// Sample products array
const products = [
  { _id: '1', name: 'Product 1', description: 'Description 1', price: 100, image: 'https://via.placeholder.com/150' },
  { _id: '2', name: 'Product 2', description: 'Description 2', price: 200, image: 'https://via.placeholder.com/150' },
  { _id: '3', name: 'Product 3', description: 'Description 3', price: 300, image: 'https://via.placeholder.com/150' },
];

router.get('/products', (req, res) => {
  res.json(products);
});

module.exports = router;
