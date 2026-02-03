const rateLimit = require("express-rate-limit");

/**
 * Rate limiter for authentication endpoints.
 * Prevents brute-force attacks by limiting login attempts.
 * Allows 5 requests per 15 minutes window per IP.
 */
const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 requests per windowMs
  message: {
    valid: false,
    token: null,
    message: "Too many authentication attempts. Please try again later.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * Rate limiter for password recovery endpoints.
 * More restrictive than auth endpoints due to sensitive nature.
 * Allows 3 requests per hour per IP.
 */
const recoveryRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 3, // Limit each IP to 3 requests per windowMs
  message: {
    success: false,
    message: "Too many recovery attempts. Please try again later.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = {
  authRateLimiter,
  recoveryRateLimiter,
};
