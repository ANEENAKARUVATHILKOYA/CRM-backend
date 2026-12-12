const express = require("express");

const router = express.Router();

const { register, login, refreshToken, getProfile, logout  } = require("../controllers/auth.controller");
const registerValidator = require("../validators/register.validator");
const loginValidator = require("../validators/login.validator");
const refreshTokenValidator = require("../validators/refreshToken.validator");
const {
  authenticateUser,
  authorizeRoles,
} = require("../../../middlewares/auth.middleware");

// POST /api/users/register
router.post("/register", registerValidator, register);

// Login
router.post("/login", loginValidator, login);

// Refresh access token
router.post("/token/refresh", refreshTokenValidator,refreshToken );

// GET USER PROFILE (PROTECTED)
router.get("/profile", authenticateUser, getProfile);

// USER LOGOUT (PROTECTED)
router.post("/logout", authenticateUser, logout);

module.exports = router;
