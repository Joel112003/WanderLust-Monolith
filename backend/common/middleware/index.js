
const auth = require('./auth');
const { notFound, errorHandler, asyncHandler } = require('./errorHandler');

module.exports = {
  ...auth,
  notFound,
  errorHandler,
  asyncHandler,
};
