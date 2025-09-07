// src/controllers/productsControllers.js
// Temporary in-memory products (replace with DB later)
const products = [
  {
    id: 1,
    name: "Product A",
    description: "This is Product A",
    price: 1000,
    image: "https://via.placeholder.com/300x200?text=Product+A",
  },
  {
    id: 2,
    name: "Product B",
    description: "This is Product B",
    price: 1500,
    image: "https://via.placeholder.com/300x200?text=Product+B",
  },
  {
    id: 3,
    name: "Product C",
    description: "This is Product C",
    price: 2000,
    image: "https://via.placeholder.com/300x200?text=Product+C",
  },
];

// GET all products
export const listProducts = (req, res) => {
  res.json(products);
};

// GET single product by ID
export const getProduct = (req, res) => {
  const product = products.find((p) => p.id === parseInt(req.params.id));
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: "Product not found" });
  }
};

