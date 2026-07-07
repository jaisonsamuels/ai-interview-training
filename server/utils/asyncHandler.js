/**
 * Wraps an async Express route handler so any rejected promise is
 * automatically forwarded to the error-handling middleware instead of
 * requiring a try/catch block in every controller.
 */
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

export default asyncHandler;
