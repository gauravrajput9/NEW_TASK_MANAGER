import User from "../models/users.model.js";
import { COOKIE_NAME, getCookieValue, verifySessionToken } from "../utils/auth.js";

export const requireAuth = async (req, res, next) => {
  try {
    const token = getCookieValue(req, COOKIE_NAME);
    const payload = verifySessionToken(token);

    if (!payload?.sub) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const user = await User.findById(payload.sub);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("Auth Middleware Error:", error);
    return res.status(401).json({
      success: false,
      message: "Authentication required",
    });
  }
};
