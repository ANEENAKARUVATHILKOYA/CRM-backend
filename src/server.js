require("dotenv").config();

const app = require("./app");
const sequelize = require("./config/database");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Test PostgreSQL connection
    await sequelize.authenticate();

    console.log("PostgreSQL connected successfully!");

    // Start Express server
    app.listen(PORT, () => {
      console.log(`CRM Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Unable to connect to PostgreSQL:", error.message);
    process.exit(1);
  }
};

startServer();
