export const protect = async (req, res, next) => {
  // existing code
};

export const adminOnly = (req, res, next) => {
  console.log("🔥 adminOnly middleware HIT", req.user?.role);

  if (!req.user) {
    const err = new Error("Not authorized");
    err.statusCode = 401;
    return next(err);
  }

  if (req.user.role !== "admin") {
    const err = new Error("Access denied: Admins only");
    err.statusCode = 403;
    return next(err);
  }

  next();
};
