// server.js - Express.js RESTful API with Advanced Features

const express = require('express');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

// --------------------
// Middleware
// --------------------
app.use(bodyParser.json());

// Logger Middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Authentication Middleware
const authMiddleware = (req, res, next) => {
  const apiKey = req.headers['x-api-key'];
  if (!apiKey || apiKey !== 'mysecretkey') {
    return next(new ValidationError('Unauthorized'));
  }
  next();
};

// Validation Middleware
const validateProduct = (req, res, next) => {
  const { name, description, price, category, inStock } = req.body;
  if (!name || !description || typeof price !== 'number' || !category || typeof inStock !== 'boolean') {
    return next(new ValidationError('Invalid product data'));
  }
  next();
};

// --------------------
// Custom Error Classes
// --------------------
class NotFoundError extends Error {
  constructor(message) {
    super(message);
    this.status = 404;
  }
}

class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.status = 400;
  }
}

// --------------------
// In-memory Products
// --------------------
let products = [
  { id: '1', name: 'Laptop', description: 'High-performance laptop', price: 1200, category: 'electronics', inStock: true },
  { id: '2', name: 'Smartphone', description: 'Latest model smartphone', price: 800, category: 'electronics', inStock: true },
  { id: '3', name: 'Coffee Maker', description: 'Programmable coffee maker', price: 50, category: 'kitchen', inStock: false },
  { id: '4', name: 'Blender', description: 'High-speed blender', price: 100, category: 'kitchen', inStock: true }
];

// --------------------
// Routes
// --------------------

// Hello World
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Apply auth middleware to all /api/products routes
app.use('/api/products', authMiddleware);

// GET all products with optional filtering, search, pagination
app.get('/api/products', (req, res, next) => {
  try {
    let result = [...products];

    // Filter by category
    if (req.query.category) {
      result = result.filter(p => p.category.toLowerCase() === req.query.category.toLowerCase());
    }

    // Search by name
    if (req.query.search) {
      const search = req.query.search.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(search));
    }

    // Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || result.length;
    const start = (page - 1) * limit;
    const end = start + limit;
    const paginatedResult = result.slice(start, end);

    res.json({
      total: result.length,
      page,
      limit,
      data: paginatedResult
    });
  } catch (err) {
    next(err);
  }
});

// GET product by ID
app.get('/api/products/:id', (req, res, next) => {
  try {
    const product = products.find(p => p.id === req.params.id);
    if (!product) throw new NotFoundError('Product not found');
    res.json(product);
  } catch (err) {
    next(err);
  }
});

// POST create product
app.post('/api/products', validateProduct, (req, res, next) => {
  try {
    const { name, description, price, category, inStock } = req.body;
    const newProduct = { id: uuidv4(), name, description, price, category, inStock };
    products.push(newProduct);
    res.status(201).json(newProduct);
  } catch (err) {
    next(err);
  }
});

// PUT update product
app.put('/api/products/:id', validateProduct, (req, res, next) => {
  try {
    const product = products.find(p => p.id === req.params.id);
    if (!product) throw new NotFoundError('Product not found');
    const { name, description, price, category, inStock } = req.body;
    Object.assign(product, { name, description, price, category, inStock });
    res.json(product);
  } catch (err) {
    next(err);
  }
});

// DELETE product
app.delete('/api/products/:id', (req, res, next) => {
  try {
    const index = products.findIndex(p => p.id === req.params.id);
    if (index === -1) throw new NotFoundError('Product not found');
    products.splice(index, 1);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

// GET product statistics (count by category)
app.get('/api/products/stats', (req, res, next) => {
  try {
    const stats = products.reduce((acc, product) => {
      acc[product.category] = (acc[product.category] || 0) + 1;
      return acc;
    }, {});
    res.json(stats);
  } catch (err) {
    next(err);
  }
});

// --------------------
// Global Error Handler
// --------------------
app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({ error: err.message || 'Internal Server Error' });
});

// --------------------
// Start Server
// --------------------
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = app;
