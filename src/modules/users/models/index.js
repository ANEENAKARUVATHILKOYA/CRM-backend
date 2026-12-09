const User = require("./user.model");
const RefreshToken = require("./refreshToken.model");

// One user can have multiple refresh tokens
User.hasMany(RefreshToken, {
  foreignKey: "user_id",
  as: "refreshTokens",
});

// Each refresh token belongs to one user
RefreshToken.belongsTo(User, {
  foreignKey: "user_id",
  as: "user",
});

module.exports = {
  User,
  RefreshToken,
};
