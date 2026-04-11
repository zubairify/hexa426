import pg from 'pg';
import winston from 'winston';
const { Pool } = pg;
const { query, validationResult } = require('express-validator');

const logger = winston.createLogger({
    level: 'info',
    format: winston.format.json(),
    transports: [
        new winston.transports.Console(),
        new winston.transports.File({ filename: 'combined.log' }),
    ],
});

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'postgres',
  password: 'postgres',
  port: 5432,
});

const getProducts = async (req, res) => {
    logger.log('info', 'Fetching all products');
    try {
        const result = await pool.query('SELECT * FROM products');
        res.status(200).json(result.rows);
    } catch (err) {
        logger.log('error', 'Error executing query', err.stack);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

const getProductByCode = async (req, res) => {
    logger.log('info', `Fetching product with code: ${req.params.code}`);
    if(query('code').isEmpty()) {
        return res.status(400).json({ error: 'Code parameter is required' });
    }
    const { code } = req.params;

    try {
        const result = await pool.query('SELECT * FROM products WHERE code = $1', [code]);
        if (result.isEmpty()) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.json(result.rows[0]);
    } catch (err) {
        logger.log('error', 'Error executing query', err.stack);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

const addProduct = async (req, res) => {
    const { code, name, price } = req.body;
    logger.log('info', `Adding product with code: ${req.body.code}`);
    try {
        const result = await pool.query(
            'INSERT INTO products (code, name, price) VALUES ($1, $2, $3) RETURNING *',
            [code, name, price]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        logger.log('error', 'Error executing query', err.stack);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

const delProduct = async (req, res) => {
    const { code } = req.params;
    logger.log('info', `Deleting product with code: ${code}`);

    try {
        const result = await pool.query('DELETE FROM products WHERE code = $1 RETURNING *', [code]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.json(result.rows[0]);
    } catch (err) {
        logger.log('error', 'Error executing query', err.stack);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

// Get: /api/v1/products?min=5000&max=50000
const getProductsByPriceRange = async (req, res) => {
    const { min, max } = req.query;
    logger.log('info', `Fetching products with price between ${min} and ${max}`);
    try {
        const result = await pool.query('SELECT * FROM products WHERE price BETWEEN $1 AND $2', [min, max]);
        res.json(result.rows);
    } catch (err) {
        logger.log('error', 'Error executing query', err.stack);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

// Get: /api/v1/products/priceAsc=true
const getProductsByPriceAsc = async (req, res) => {
    const { priceAsc } = req.query;
    logger.log('info', `Fetching products ordered by price: ${priceAsc}`);
    try {
        if(priceAsc === 'true') {
            const result = await pool.query('SELECT * FROM products ORDER BY price ASC');
            res.json(result.rows);
        } else {
            const result = await pool.query('SELECT * FROM products ORDER BY price DESC');
            res.json(result.rows);
        }
    } catch (err) {
        logger.log('error', 'Error executing query', err.stack);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

export { getProducts, getProductByCode, addProduct, delProduct, getProductsByPriceRange, getProductsByPriceAsc };
