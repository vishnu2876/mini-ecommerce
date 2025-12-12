const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  image: String
});

const Product = mongoose.model('Product', productSchema);

mongoose.connect('mongodb+srv://vishnu2876:Vishnu2006@mini-ecommerce-cluster.3gfau0q.mongodb.net/mini-ecommerce')
  .then(async () => {
    console.log('MongoDB connected');

    const products = [
      { name: 'Laptop', description: 'High performance laptop', price: 900, image: 'https://via.placeholder.com/150' },
      { name: 'Headphones', description: 'Noise-cancelling headphones', price: 120, image: 'https://via.placeholder.com/150' },
      { name: 'Smartphone', description: 'Latest model smartphone', price: 700, image: 'https://via.placeholder.com/150' }
    ];

    await Product.insertMany(products);
    console.log('Products added successfully');
    process.exit();
  })
  .catch(err => console.log('Error:', err));
