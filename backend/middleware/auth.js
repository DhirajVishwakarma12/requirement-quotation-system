const jwt = require('jsonwebtoken');
const { createHash } = require('crypto');
const User = require('../models/User');
const TokenBlacklist = require('../models/TokenBlacklist');

async function authenticate(req, res, next, optional) {
  const token = req.cookies?.token || req.headers.authorization?.replace(/^Bearer\s+/i, '');
  if (!token) return optional ? next() : res.status(401).json({ message: 'Authentication required' });

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    if (optional) return next();
    return res.status(401).json({ message: 'Invalid or expired token' });
  }

  try {
    const tokenHash = createHash('sha256').update(token).digest('hex');
    if (await TokenBlacklist.exists({ tokenHash })) {
      if (optional) return next();
      return res.status(401).json({ message: 'Session has been revoked' });
    }
    req.user = await User.findById(decoded.id).select('-password').lean();
    if (!req.user) {
      if (optional) return next();
      return res.status(401).json({ message: 'User not found' });
    }
    req.authToken = token;
    req.authTokenExpiresAt = new Date(decoded.exp * 1000);
    return next();
  } catch (error) {
    return next(error);
  }
}

const protect = (req, res, next) => authenticate(req, res, next, false);
const optionalProtect = (req, res, next) => authenticate(req, res, next, true);

function allow(...roles) {
  return (req, res, next) => roles.includes(req.user.role) ? next() : res.status(403).json({ message: 'Permission denied' });
}
module.exports = { protect, optionalProtect, allow };
