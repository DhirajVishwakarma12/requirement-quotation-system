const router = require('express').Router();
const c = require('../controllers/authController');
const { protect, optionalProtect } = require('../middleware/auth');

function preventSessionCaching(req, res, next) {
  res.set({
    'Cache-Control': 'no-store, no-cache, must-revalidate, private',
    Pragma: 'no-cache',
    Expires: '0',
  });
  delete req.headers['if-none-match'];
  delete req.headers['if-modified-since'];
  next();
}

router.post('/register', c.register);
router.post('/login', c.login);
router.post('/verify-otp', c.verifyOtp);
router.post('/resend-otp', c.resendOtp);
router.get('/me', preventSessionCaching, optionalProtect, c.me);
router.post('/logout', protect, c.logout);
module.exports = router;
