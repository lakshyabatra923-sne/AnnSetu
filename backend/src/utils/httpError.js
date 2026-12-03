/**
 * Creates an Error instance with an HTTP statusCode for errorHandler middleware.
 * @param {number} statusCode
 * @param {string} message
 */
function createHttpError(statusCode, message) {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
}

module.exports = { createHttpError };
