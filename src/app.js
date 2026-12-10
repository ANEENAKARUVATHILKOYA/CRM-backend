const express = require("express");
const cors = require("cors");

const routes = require("./routes/index");
const errorHandler = require("./middlewares/error.middleware");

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


app.use("/api", routes);
app.use(errorHandler);

module.exports = app;
