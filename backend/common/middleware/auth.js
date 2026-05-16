
const jwt = require('jsonwebtoken');
const User = require('../../models/user');
const Listing = require('../../models/listing');

const generateToken = (user) =>
  jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );


const _verifyBearerToken = async (req, res, next, errorMessage = 'Authentication failed') => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'No authorization token found' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      return res.status(401).json({ success: false, message: 'User not found or token is invalid' });
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ success: false, message: 'Token expired, please login again' });
    }
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ success: false, message: 'Invalid token' });
    }
    return res.status(500).json({ success: false, message: errorMessage });
  }
};

const isAuthenticated = (req, res, next) => _verifyBearerToken(req, res, next, 'Authentication error');

const isLoggedIn = isAuthenticated;

const verifyToken = isAuthenticated;

const isOwner = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }
    if (listing.owner.toString() !== req.user.id) {
      return res.status(403).json({ message: 'You are not authorized to perform this action' });
    }
    next();
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const authorize = (roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).json({ success: false, message: 'Forbidden: Access denied' });
  }
  next();
};

const isAdmin = (req, res, next) => {
  if (!req.user?.isAdmin) {
    return res.status(403).json({ error: 'Access denied. Admin only.' });
  }
  next();
};

const adminAuth = async (req, res, next) => {
  try {
    const token =
      req.header('x-auth-token') ||
      req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({ message: 'No token, authorization denied' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findOne({ _id: decoded.id, isAdmin: true });

    if (!user) {
      return res.status(403).json({ message: 'Admin access required' });
    }

    req.user = user;
    req.token = token;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token, authorization denied' });
  }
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
};
