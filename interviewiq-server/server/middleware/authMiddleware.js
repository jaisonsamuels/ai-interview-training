import admin from "../config/firebaseAdmin.js";
import User from "../models/User.js";
import asyncHandler from "../utils/asyncHandler.js";

/**
 * Protects routes by verifying the Firebase ID token sent in the
 * Authorization header as `Bearer <token>`. On success, attaches the
 * corresponding MongoDB user document to req.user.
 */
const protect = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401);
    throw new Error("Not authorized. No token provided.");
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = await admin.auth().verifyIdToken(token);
    req.firebaseUser = decoded; // raw decoded Firebase token (uid, email, etc.)

    // Attach the Mongo user profile if it exists yet (may not, on first login).
    const user = await User.findOne({ firebaseUid: decoded.uid });
    req.user = user || null;

    next();
  } catch (error) {
    res.status(401);
    throw new Error("Not authorized. Invalid or expired token.");
  }
});

/**
 * Use after `protect` on routes that require a fully-registered Mongo user
 * (i.e. the user has already hit /register at least once).
 */
const requireProfile = (req, res, next) => {
  if (!req.user) {
    res.status(404);
    throw new Error("User profile not found. Please complete registration.");
  }
  next();
};

export { protect, requireProfile };
