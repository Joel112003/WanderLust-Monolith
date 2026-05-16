/**
 * services/userService.js
 * All User database queries live here.
 */
const User = require('../models/user');

const findById = (id) => User.findById(id).select('-password');

const findByEmailOrUsername = (email, username) =>
  User.findOne({ $or: [{ email }, { username }] });

const findHostById = (id) =>
  User.findById(id).select(
    'username email profilePic bio location languages responseRate responseTime totalGuests superHost preferredContact verified createdAt'
  );

const register = async ({ username, email, password }) => {
  const newUser = new User({ username, email });
  return User.register(newUser, password);
};

const updateById = (id, updates) =>
  User.findByIdAndUpdate(id, { $set: updates }, { new: true, runValidators: true }).select('-password');

const incrementTotalGuests = (userId, count) =>
  User.findByIdAndUpdate(userId, { $inc: { totalGuests: count } }, { new: true });

module.exports = {
  findById,
  findByEmailOrUsername,
  findHostById,
  register,
  updateById,
  incrementTotalGuests,
};
