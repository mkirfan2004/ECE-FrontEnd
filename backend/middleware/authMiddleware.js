const jwt = require("jsonwebtoken");

// ===============================
// VERIFY JWT TOKEN
// ===============================
const protect = (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET
      );

      req.user = decoded;

      return next();
    } catch (error) {
      console.error("JWT Error:", error.message);

      return res.status(401).json({
        message: "Not authorized. Invalid token.",
      });
    }
  }

  return res.status(401).json({
    message: "No token provided",
  });
};

// ===============================
// ADMIN + SUPER ADMIN
// ===============================
const adminOnly = (req, res, next) => {
  if (
    req.user.role === "admin" ||
    req.user.role === "super_admin"
  ) {
    return next();
  }

  return res.status(403).json({
    message: "Admin access only",
  });
};

// ===============================
// SUPER ADMIN ONLY
// ===============================
const superAdminOnly = (req, res, next) => {
  if (req.user.role === "super_admin") {
    return next();
  }

  return res.status(403).json({
    message: "Super Admin access only",
  });
};

// ===============================
// VENDOR ONLY
// ===============================
const vendorOnly = (req, res, next) => {
  if (req.user.role === "vendor") {
    return next();
  }

  return res.status(403).json({
    message: "Vendor access only",
  });
};

// ===============================
// CUSTOMER ONLY
// ===============================
const customerOnly = (req, res, next) => {
  if (req.user.role === "customer") {
    return next();
  }

  return res.status(403).json({
    message: "Customer access only",
  });
};

module.exports = {
  protect,
  adminOnly,
  superAdminOnly,
  vendorOnly,
  customerOnly,
};