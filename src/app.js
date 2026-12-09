const express = require("express");
const cors = require("cors");

const authRoutes = require("./modules/users/routes/auth.routes");
const errorHandler = require("./middlewares/error.middleware");
const companyRoutes = require("./modules/companies/routes/company.routes");


const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "CRM Backend API is running",
  });
});

// User routes
app.use("/api/users", authRoutes);
// Company routes
app.use("/api/companies", companyRoutes);

// Centralized error handler (must be last)
app.use(errorHandler);

module.exports = app;
