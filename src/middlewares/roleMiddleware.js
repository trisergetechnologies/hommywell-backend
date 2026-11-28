/** Require the session's *active* role to match one of the listed roles. */
export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    const activeRole = req.auth?.activeRole || req.user?.role;
    if (!roles.includes(activeRole)) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
        data: null,
      });
    }

    next();
  };
};

/**
 * Allow if the user *has* any of the listed roles (not only activeRole).
 * Used so a single admin+seller account can manage catalog while logged in as admin.
 */
export const authorizeAnyOfRoles = (...roles) => {
  return (req, res, next) => {
    const userRoles = Array.isArray(req.auth?.roles)
      ? req.auth.roles
      : Array.isArray(req.user?.roles)
        ? req.user.roles
        : [req.auth?.activeRole || req.user?.role].filter(Boolean);

    if (roles.some((role) => userRoles.includes(role))) {
      return next();
    }

    return res.status(403).json({
      success: false,
      message: "Access denied",
      data: null,
    });
  };
};
