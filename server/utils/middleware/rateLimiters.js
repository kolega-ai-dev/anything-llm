const rateLimit = require("express-rate-limit");

/**
 * Rate limiter for authentication endpoints to prevent brute force attacks.
 * Limits requests to 5 attempts per 15 minutes per IP address.
 */
const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts per window
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_request, response) => {
    response.status(429).json({
      error: "Too many attempts, please try again later.",
    });
  },
});

module.exports = {
  authRateLimiter,
};
