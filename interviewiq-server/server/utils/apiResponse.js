/**
 * Small helper to keep JSON response shape consistent across the API.
 */
export const sendSuccess = (res, statusCode, message, data = null) => {
  res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};
