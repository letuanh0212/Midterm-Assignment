import jwt from "jsonwebtoken";

// ACCESS TOKEN
export const generateAccessToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      name: user.username, 
      role: user.role
    },
    process.env.JWT_SECRET,
    { expiresIn: "15m" } // 15 phút
  );
};

// REFRESH TOKEN
export const generateRefreshToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      name: user.username,
      role: user.role
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};