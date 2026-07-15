const jwt = require('jsonwebtoken');

const User = require('./models/user');
const Listing = require('./models/listing');
const BlacklistedToken = require('./models/token');

const JWT_ALGORITHMS = ['HS256'];

const generateToken = (user) =>
  jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { algorithm: 'HS256', expiresIn: '7d' });

const _verifyBearer = async (req, res, next) => {
  try {
    const auth = req.headers.authorization;
    if (!auth?.startsWith('Bearer '))
      return res.status(401).json({ success: false, message: 'No authorization token found' });

    const rawToken = auth.split(' ')[1];

    // Check if the token has been revoked (e.g. after logout)
    const isBlacklisted = await BlacklistedToken.findOne({ token: rawToken });
    if (isBlacklisted)
      return res.status(401).json({ success: false, message: 'Token has been revoked. Please login again.' });

    const decoded = jwt.verify(rawToken, process.env.JWT_SECRET, { algorithms: JWT_ALGORITHMS });
    const user = await User.findById(decoded.id).select('-password');
    if (!user)
      return res.status(401).json({ success: false, message: 'User not found or token is invalid' });

    req.user = user;
    req.token = rawToken;
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError')
      return res.status(401).json({ success: false, message: 'Token expired, please login again' });
    if (err.name === 'JsonWebTokenError')
      return res.status(401).json({ success: false, message: 'Invalid token' });
    return res.status(500).json({ success: false, message: 'Authentication error' });
  }
};

const isAuthenticated = (req, res, next) => _verifyBearer(req, res, next);
const isLoggedIn      = isAuthenticated;
const verifyToken     = isAuthenticated;

const isOwner = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing)
      return res.status(404).json({ message: 'Listing not found' });
    if (listing.owner.toString() !== req.user.id)
      return res.status(403).json({ message: 'You are not authorized to perform this action' });
    next();
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

const authorize = (roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role))
    return res.status(403).json({ success: false, message: 'Forbidden: Access denied' });
  next();
};

const isAdmin = (req, res, next) => {
  if (!req.user?.isAdmin)
    return res.status(403).json({ error: 'Access denied. Admin only.' });
  next();
};

const adminAuth = async (req, res, next) => {
  try {
    const token = req.header('x-auth-token') || req.header('Authorization')?.replace('Bearer ', '');
    if (!token)
      return res.status(401).json({ message: 'No token, authorization denied' });

    const decoded = jwt.verify(token, process.env.JWT_SECRET, { algorithms: JWT_ALGORITHMS });
    const user = await User.findOne({ _id: decoded.id, isAdmin: true });
    if (!user)
      return res.status(403).json({ message: 'Admin access required' });

    req.user = user;
    req.token = token;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token, authorization denied' });
  }
};

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

const errorHandler = (err, req, res, next) => {
  const status = err.status || err.statusCode || 500;
  res.status(status).json({ success: false, error: err.message || 'Internal Server Error' });
};

module.exports = {
  generateToken,
  isAuthenticated,
  isLoggedIn,
  verifyToken,
  isOwner,
  authorize,
  isAdmin,
  adminAuth,
  asyncHandler,
  errorHandler,
};
