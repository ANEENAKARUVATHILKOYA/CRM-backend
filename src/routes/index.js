const express = require("express");
const router = express.Router();

const authRoutes = require("../modules/users/routes/auth.routes");
const companyRoutes = require("../modules/companies/routes/company.routes");
const leadRoutes = require("../modules/leads/routes/lead.routes");
const dealRoutes = require("../modules/deals/routes/deal.routes");
const ticketRoutes = require("../modules/tickets/routes/ticket.routes");

//panels import
const noteRoutes = require("../modules/activities/notes/routes/note.routes");
const taskRoutes = require("../modules/activities/tasks/routes/task.routes");
const callRoutes = require("../modules/activities/calls/routes/call.routes");
const meetingRoutes = require("../modules/activities/meetings/routes/meeting.routes");
const emailRoutes = require("../modules/activities/emails/routes/email.routes");

//dashboard import
const dashboardRoutes = require("../modules/dashboard/routes/dashboard.routes");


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


//panel routes
router.use("/activities", noteRoutes);
router.use("/activities", taskRoutes);
router.use("/activities", callRoutes);
router.use("/activities", meetingRoutes);
router.use("/activities", emailRoutes);


//dashboard route
router.use("/dashboard", dashboardRoutes);


module.exports = router


