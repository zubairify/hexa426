import express from "express";
import * as prod from "./products.js";
import morgan from "morgan";

const app = express();
app.use(express.json());
app.use(morgan('combined'));

app.get("/api/v1/products", prod.getProducts);
app.get("/api/v1/products/:code", prod.getProductByCode);
app.post("/api/v1/products", prod.addProduct);
app.delete("/api/v1/products/:code", prod.delProduct);

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
