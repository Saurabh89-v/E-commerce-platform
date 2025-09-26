const Product = require('../models/Product');

async function getRecommendations(cartItems) {
  const allProducts = await Product.find();
  const tags = cartItems.flatMap(item => item.tags);
  return allProducts.filter(p => tags.some(tag => p.tags.includes(tag)));
}

module.exports = { getRecommendations };
