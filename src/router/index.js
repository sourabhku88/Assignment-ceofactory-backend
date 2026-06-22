const express = require("express");
const authRoute = require("./auth/auth.route");
const opportunityRoute = require("./opportunity/opportunity.route");

const router = express.Router();

router.use("/auth", authRoute);
router.use("/opportunities", opportunityRoute);

module.exports = router;
