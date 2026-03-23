import User from "../models/userModels.js";
import bcrypt from "bcryptjs";
import {
  generateAccessToken,
  generateRefreshToken
} from "../Utils/generateToken.js";

// REGISTER
export const registerUser = async (data) => {
  const { username, email, password, role = 'user' } = data;

  const exist = await User.findOne({ email });
  if (exist) {
    throw new Error("Email already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    username,
    email,
    password: hashedPassword,
    role
  });

  return user;
};

// LOGIN
export const loginUser = async (email, password) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new Error("User not found");
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error("Wrong password");
  }

  // tạo token
  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  // lưu refreshToken vào DB
  user.refreshToken = refreshToken;
  await user.save();

  return {
    user: {
      _id: user._id,
      username: user.username,
      email: user.email,
      role: user.role
    },
    accessToken,
    refreshToken
  };
};