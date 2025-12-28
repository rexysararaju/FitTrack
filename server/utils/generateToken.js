import jwt from "jsonwebtoken";

// 🔐 Short-lived token (used for API access)
export const generateAccessToken = (userId) => {      //we need both short-lived and long-lived tokens because short-lived tokens enhance security by limiting the window of opportunity for misuse if compromised, while long-lived tokens improve user experience by reducing the frequency of re-authentication.
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
  );
};

// 🔁 Long-lived token (used to refresh access token)
export const generateRefreshToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: "7d" }
  );
};
