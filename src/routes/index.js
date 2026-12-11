const express = require("express");
const router = express.Router();

const authRoutes = require("../modules/users/routes/auth.routes");
const companyRoutes = require("../modules/companies/routes/company.routes");
const leadRoutes = require("../modules/leads/routes/lead.routes");
const dealRoutes = require("../modules/deals/routes/deal.routes");
const ticketRoutes = require("../modules/tickets/routes/ticket.routes");


// User routes
router.use("/users", authRoutes);

// Company routes
router.use("/companies", companyRoutes);

//leads routes
router.use("/leads", leadRoutes);

//deal router
router.use("/deals", dealRoutes);

//ticket router
router.use("/tickets", ticketRoutes);




module.exports = router


