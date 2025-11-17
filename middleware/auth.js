// middleware/auth.js
const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  let token = null;

  // 1. Try Authorization header (Bearer <token>)
  const authHeader = req.headers["authorization"] || req.headers["Authorization"];
  
  if (authHeader && typeof authHeader === "string") {
    const parts = authHeader.split(" ");
    if (parts.length === 2 && parts[0] === "Bearer") {
      token = parts[1];
    }
  }

  // 2. Fallback: cookie token
  if (!token && req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }

  // 3. If no token → user = null, continue (no block)
  if (!token) {
    req.user = null; // VERY IMPORTANT → prevents user undefined error
    return next();
  }

  try {
    // Secret key (use from app.js or default)
    const secret = req.app.locals.JWT_SECRET || "SECRET123";

    // Verify token
    const decoded = jwt.verify(token, secret);

    // Attach user to request
    req.user = decoded;
    next();
  } catch (err) {
    req.user = null; // If invalid token → still define user
    next();
  }
};
