//Global error handling middleware
export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;     //Default to 500 if statusCode not set

  console.error("🔥 ERROR:", err.message);

  res.status(statusCode).json({     //Send JSON response
    success: false,
    message: err.message || "Server Error",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),      //Include stack trace in development
  });
};
