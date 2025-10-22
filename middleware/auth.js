function isAuthenticated(req, res, next) {
  if (req.session && req.session.userId) {
    return next();
  }
  res.redirect('/login');
}

console.log('auth middleware loaded');

module.exports = { isAuthenticated };