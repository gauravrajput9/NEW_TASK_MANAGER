import User from "../models/users.model.js";
import { clearSessionCookie, createSessionToken, setSessionCookie } from "../utils/auth.js";

const passwordIsStrongEnough = (password) =>
  typeof password === "string" && password.length >= 8;

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and password are required",
      });
    }

    if (!passwordIsStrongEnough(password)) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
    }

    const user = new User({ name, email });
    await user.setPassword(password);
    await user.save();

    setSessionCookie(res, createSessionToken(user));

    return res.status(201).json({
      success: true,
      message: "Account created successfully",
      user: user.toSafeJSON(),
    });
  } catch (error) {
    console.error("Register Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
    const passwordMatches = user ? await user.verifyPassword(password) : false;

    if (!user || !passwordMatches) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    setSessionCookie(res, createSessionToken(user));

    return res.status(200).json({
      success: true,
      message: "Signed in successfully",
      user: user.toSafeJSON(),
    });
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const logout = async (_req, res) => {
  clearSessionCookie(res);

  return res.status(200).json({
    success: true,
    message: "Signed out successfully",
  });
};

export const getCurrentUser = async (req, res) => {
  return res.status(200).json({
    success: true,
    user: req.user.toSafeJSON(),
  });
};
