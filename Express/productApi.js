import express from "express";
import * as prod from "./products.js";
import morgan from "morgan";
import cors from "cors";
import passport from "passport";
import { authUser } from "./authdemo.js";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

// Configure Passport to use the local strategy for authentication
passport.use(new LocalStrategy(authUser));

// Set up rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});
// Apply the rate limiting middleware to all requests
app.use(limiter);

// Use Helmet for security headers, which helps protect against some common vulnerabilities
app.use(helmet());

const app = express();
// Middleware to parse JSON bodies
app.use(express.json());
// Use morgan for logging HTTP requests
app.use(morgan('combined'));
// Enable CORS for all routes
app.use(cors());
// Initialize Passposrt for authentication on every request
app.use(passport.initialize());
// Use Passport's session management (if needed)
app.use(passport.session());


// Global error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

app.get("/api/v1/products", prod.getProducts);
app.get("/api/v1/products/:code", prod.getProductByCode);
app.post("/api/v1/products", prod.addProduct);
app.delete("/api/v1/products/:code", prod.delProduct);

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
