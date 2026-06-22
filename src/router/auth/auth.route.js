const express = require("express");
const { login } = require("../../controllers/auth/login.controller");
const { register } = require("../../controllers/auth/rigester.controller");
const { getMe } = require("../../controllers/auth/me.controller");
const validate = require("../../middleware/validate");
const authenticate = require("../../middleware/auth");
const { loginSchema, registerSchema } = require("../../validators/auth.validator");

const router = express.Router();

router.post("/login", validate(loginSchema), login);
router.post("/register", validate(registerSchema), register);
router.get("/me", authenticate, getMe);

module.exports = router;
