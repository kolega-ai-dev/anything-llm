const rateLimit = require("express-rate-limit");

/**
 * Rate limiter for authentication endpoints to prevent brute force attacks.
 * Limits requests to 5 per 15 minutes per IP address.
 */
const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_request, response) => {
    response.status(429).json({
      success: false,
      message: "Too many login attempts. Please try again later.",
    });
  },
  keyGenerator: (request) => {
    return request.ip || "unknown";
  },
});

module.exports = {
  authRateLimiter,
};
