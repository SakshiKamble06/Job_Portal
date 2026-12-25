
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    // Check whether user is logged in
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    // Check user role permission
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Access Denied. You don't have permission.",
      });
    }

    next();
  };
};

module.exports = authorizeRoles;
