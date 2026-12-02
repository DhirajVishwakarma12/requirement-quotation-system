const jwt = require('jsonwebtoken');
const { createHash } = require('crypto');
const User = require('../models/User');
const TokenBlacklist = require('../models/TokenBlacklist');
const { JWT_ISSUER, JWT_AUDIENCE } = require('../config/jwt');

function logAuthDiagnostic(req, event, error) {
  console.warn('[auth-diagnostic]', {
    event,
    method: req.method,
    path: req.path,
    origin: req.get('origin') || null,
    hasSessionCookie: Boolean(req.cookies?.token),
    hasBearerToken: /^Bearer\s/i.test(req.get('authorization') || ''),
    errorName: error?.name,
  });
}

async function authenticate(req, res, next, optional) {
  const token = req.cookies?.token || req.headers.authorization?.replace(/^Bearer\s+/i, '');
  if (!token) {
    if (!optional) {
      logAuthDiagnostic(req, 'missing_credentials');
      return res.status(401).json({ message: 'Authentication required' });
    }
    return next();
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET, {
      issuer: JWT_ISSUER,
      audience: JWT_AUDIENCE,
    });
  } catch (error) {
    logAuthDiagnostic(req, 'invalid_or_expired_token', error);
    if (optional) return next();
    return res.status(401).json({ message: 'Invalid or expired token' });
  }

  try {
    const tokenHash = createHash('sha256').update(token).digest('hex');
    if (await TokenBlacklist.exists({ tokenHash })) {
      logAuthDiagnostic(req, 'revoked_token');
      if (optional) return next();
      return res.status(401).json({ message: 'Session has been revoked' });
    }
    const userId = decoded.sub || decoded.id;
    if (typeof userId !== 'string' || !userId) {
      logAuthDiagnostic(req, 'session_subject_missing');
      if (optional) return next();
      return res.status(401).json({ message: 'Invalid or expired token' });
    }
    req.user = await User.findById(userId).select('-password').lean();
    if (!req.user) {
      logAuthDiagnostic(req, 'session_user_not_found');
      if (optional) return next();
      return res.status(401).json({ message: 'User not found' });
    }
    req.authToken = token;
    req.authTokenExpiresAt = new Date(decoded.exp * 1000);
    return next();
  } catch (error) {
    console.error('[auth-diagnostic] session_lookup_failed', {
      method: req.method,
      path: req.path,
      errorName: error.name,
      errorCode: error.code,
    });
    return next(error);
  }
}

const protect = (req, res, next) => authenticate(req, res, next, false);
const optionalProtect = (req, res, next) => authenticate(req, res, next, true);

function allow(...roles) {
  return (req, res, next) => roles.includes(req.user.role) ? next() : res.status(403).json({ message: 'Permission denied' });
}
module.exports = { protect, optionalProtect, allow };
