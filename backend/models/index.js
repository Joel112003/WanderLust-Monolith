/**
 * Central re-export for all Mongoose models.
 * Import from here instead of requiring each model file directly:
 *   const { User, Listing, Booking } = require('./models');
 */
const User               = require('./user');
const Listing            = require('./listing');
const Booking            = require('./Booking');
const Review             = require('./review');
const Message            = require('./Message');
const BlacklistedToken   = require('./token');
const AlternativeBooking = require('./AlternativeBooking');

module.exports = {
  User,
  Listing,
  Booking,
  Review,
  Message,
  BlacklistedToken,
  AlternativeBooking,
};
