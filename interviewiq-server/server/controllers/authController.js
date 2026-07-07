import User from "../models/User.js";
import asyncHandler from "../utils/asyncHandler.js";
import { sendSuccess } from "../utils/apiResponse.js";

/**
 * @route   POST /api/auth/register
 * @desc    Creates (or returns existing) MongoDB profile for a Firebase user.
 *          Called by the client right after Firebase signup/login.
 * @access  Private (requires valid Firebase ID token)
 */
export const register = asyncHandler(async (req, res) => {
  const { uid, email, name: tokenName, picture } = req.firebaseUser;
  const { name, photo } = req.body;

  let user = await User.findOne({ firebaseUid: uid });

  if (!user) {
    user = await User.create({
      firebaseUid: uid,
      name: name || tokenName || email.split("@")[0],
      email,
      photo: photo || picture || "",
    });
    return sendSuccess(res, 201, "User registered successfully", user);
  }

  sendSuccess(res, 200, "User already registered", user);
});

/**
 * @route   POST /api/auth/login
 * @desc    Fetches the MongoDB profile for an already-authenticated Firebase
 *          user. If no profile exists yet, creates one on the fly so the
 *          client never has to special-case first-time Google sign-in.
 * @access  Private
 */
export const login = asyncHandler(async (req, res) => {
  const { uid, email, name, picture } = req.firebaseUser;

  let user = await User.findOne({ firebaseUid: uid });

  if (!user) {
    user = await User.create({
      firebaseUid: uid,
      name: name || email.split("@")[0],
      email,
      photo: picture || "",
    });
  }

  // Track a simple daily-streak counter.
  const today = new Date().toDateString();
  const lastActive = user.lastActiveDate ? new Date(user.lastActiveDate).toDateString() : null;
  if (lastActive !== today) {
    user.streak = lastActive === new Date(Date.now() - 86400000).toDateString() ? user.streak + 1 : 1;
    user.lastActiveDate = new Date();
    await user.save();
  }

  sendSuccess(res, 200, "Login successful", user);
});

/**
 * @route   POST /api/auth/logout
 * @desc    Stateless logout — the client clears its Firebase session.
 *          This endpoint exists mainly for symmetry / future token
 *          revocation or audit logging.
 * @access  Private
 */
export const logout = asyncHandler(async (req, res) => {
  sendSuccess(res, 200, "Logged out successfully");
});

/**
 * @route   GET /api/auth/me
 * @desc    Returns the current user's profile.
 * @access  Private
 */
export const getMe = asyncHandler(async (req, res) => {
  if (!req.user) {
    res.status(404);
    throw new Error("Profile not found. Call /register first.");
  }
  sendSuccess(res, 200, "Profile fetched", req.user);
});
