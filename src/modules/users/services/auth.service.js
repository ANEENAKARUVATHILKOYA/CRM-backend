const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");

const { User, RefreshToken, } = require("../models");
const { generateAccessToken, generateRefreshToken,} = require("../../../utils/jwtHelper");

const registerUser = async (userData) => {
  const {
    first_name,
    last_name,
    email,
    phone_number,
    password,
    company_name,
    industry_type,
    country_region,
    role,
  } = userData;

  // Check whether email already exists
  const existingUser = await User.findOne({
    where: { email },
  });

  if (existingUser) {
    const error = new Error("Email is already registered");
    error.statusCode = 409;
    throw error;
  }

  // Hash password before storing it
  const hashedPassword = await bcrypt.hash(password, 12);

  // Create new user
  const user = await User.create({
    first_name,
    last_name,
    email,
    phone_number,
    password: hashedPassword,
    company_name,
    industry_type,
    country_region,
    role,
  });

  // Exclude password from response
  const { password: _, ...safeUser } = user.toJSON();

  return safeUser;
};



const loginUser = async ({ email, password }) => {
  // Find user by email
  const user = await User.findOne({
    where: { email },
  });

  if (!user) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  // Check whether account is active
  if (!user.is_active) {
    const error = new Error("Your account is inactive");
    error.statusCode = 403;
    throw error;
  }

  // Compare entered password with hashed password
  const isPasswordValid = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordValid) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  // Generate JWT tokens
  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  // Hash refresh token before saving it
  const tokenHash = crypto
    .createHash("sha256")
    .update(refreshToken)
    .digest("hex");

  // Calculate refresh token expiration
  const decodedToken = require("jsonwebtoken").decode(refreshToken);

  await RefreshToken.create({
    user_id: user.id,
    token_hash: tokenHash,
    expires_at: new Date(decodedToken.exp * 1000),
  });

  // Exclude password from response
  const {
    password: _,
    ...safeUser
  } = user.toJSON();

  return {
    user: safeUser,
    accessToken,
    refreshToken,
  };
};


const refreshAccessToken = async (refreshToken) => {
  // Verify refresh token signature and expiration
  let decoded;

 try {
  decoded = jwt.verify(
    refreshToken,
    process.env.JWT_REFRESH_SECRET
  );
} catch (error) {
  console.error("JWT verification failed:", {
    name: error.name,
    message: error.message,
    secretLoaded: Boolean(process.env.JWT_REFRESH_SECRET),
  });

  const authError = new Error("Invalid or expired refresh token");
  authError.statusCode = 401;
  throw authError;
}

  // Hash the received refresh token
  const tokenHash = crypto
    .createHash("sha256")
    .update(refreshToken)
    .digest("hex");

  // Find the stored refresh token
  const storedToken = await RefreshToken.findOne({
    where: {
      token_hash: tokenHash,
    },
    include: [
      {
        model: User,
        as: "user",
      },
    ],
  });

  if (!storedToken || !storedToken.user) {
    const error = new Error("Refresh token not found or revoked");
    error.statusCode = 401;
    throw error;
  }

  // Check token expiration in database
  if (new Date(storedToken.expires_at) <= new Date()) {
    await storedToken.destroy();

    const error = new Error("Refresh token has expired");
    error.statusCode = 401;
    throw error;
  }

  // Check account status
  if (!storedToken.user.is_active) {
    const error = new Error("Your account is inactive");
    error.statusCode = 403;
    throw error;
  }

  // Ensure token belongs to the same user
  if (decoded.id !== storedToken.user.id) {
    const error = new Error("Invalid refresh token");
    error.statusCode = 401;
    throw error;
  }

  // Generate a new access token
  const accessToken = generateAccessToken(storedToken.user);

  return {
    accessToken,
  };
};


// GET USER PROFILE
const getUserProfile = async (userId) => {
  const user = await User.findByPk(userId, {
    attributes: { exclude: ["password"] },
  });

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  if (!user.is_active) {
    const error = new Error("User account is inactive");
    error.statusCode = 403;
    throw error;
  }

  return user;
};



// USER LOGOUT
const logoutUser = async (refreshToken, userId) => {
  if (!refreshToken) {
    const error = new Error("Refresh token is required");
    error.statusCode = 400;
    throw error;
  }

  // Hash the refresh token
  const tokenHash = crypto
    .createHash("sha256")
    .update(refreshToken)
    .digest("hex");

  // Find the stored refresh token belonging to this user
  const storedToken = await RefreshToken.findOne({
    where: {
      token_hash: tokenHash,
      user_id: userId,
    },
  });

  if (!storedToken) {
    const error = new Error("Refresh token not found or already revoked");
    error.statusCode = 401;
    throw error;
  }

  // Revoke the refresh token
  await storedToken.destroy();

  return true;
};


module.exports = {
  registerUser,
  loginUser,
  refreshAccessToken,
  getUserProfile,
  logoutUser
};
