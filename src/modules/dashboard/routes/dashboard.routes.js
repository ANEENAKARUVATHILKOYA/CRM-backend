const express = require("express");
const router = express.Router();

const dashboardController = require("../controllers/dashboard.controller");
const {
  authenticateUser,
  authorizeRoles,
} = require("../../../middlewares/auth.middleware");


router.use(authenticateUser);

router.get("/statistics", dashboardController.getStatistics);
router.get("/conversion", dashboardController.getConversion);
router.get("/sales", dashboardController.getSalesReport);
router.get("/team-performance", dashboardController.getTeamPerformance);
router.get(  "/team-performance/export",  dashboardController.exportTeamPerformance);

module.exports = router;