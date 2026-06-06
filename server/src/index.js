const express = require('express');
const app = express();
const cors = require('cors');

app.use(cors());
app.use(express.json());

// API Routes for Astra App
const productsRouter = require("./routes/products");
const landingPageRouter = require("./routes/landingPage");
const favoritesRouter = require("./routes/favorites");
const ordersRouter = require("./routes/orders");
const authRouter = require("./routes/auth");
const paymentRouter = require('./routes/payment');

// Health check
app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Astra API is running" });
});

// Mount routes
app.use("/api/auth", authRouter);
app.use("/api/products", productsRouter);
app.use("/api/landing", landingPageRouter);
app.use("/api/favorites", favoritesRouter);
app.use("/api/orders", ordersRouter);
app.use("/api/payment", paymentRouter);

module.exports = app;
