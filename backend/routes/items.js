const express = require('express');
const router = express.Router();
const passport = require('passport');

const protect = passport.authenticate('jwt', { session: false });

router.get('/', protect, (req, res) => {
  res.json({
    message: `Welcome ${req.user.name}! Here are your items.`,
    items: [],
  });
});

module.exports = router;
