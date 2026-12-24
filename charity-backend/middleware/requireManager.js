const jwt = require('jsonwebtoken');

// Runs before the manager routes: only a request with a valid token may continue
function requireManager(req, res, next) {
  try {
    const token = req.headers.authorization.split(' ')[1]; // "Bearer <token>"
    req.manager = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ message: "Please log in" });
  }
  next();
}

module.exports = requireManager;
