export const logger = (req, res, next) => {
  const now = new Date().toLocaleString();

  console.log(`📌 [${now}] ${req.method} ${req.originalUrl}`);

  next();
};

//What this does:

//Shows the request method (GET, POST, PUT, DELETE)

//Shows the endpoint

//Shows the timestamp

//Helps you debug easily