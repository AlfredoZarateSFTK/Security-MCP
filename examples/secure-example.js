// Secure code example
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const validator = require('validator');

// Secure authentication
const authenticateToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.sendStatus(401);
  
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Secure database query
function getUser(userId) {
  const query = "SELECT * FROM users WHERE id = ?";
  return database.execute(query, [userId]);
}

// Secure content display
function displayContent(userInput) {
  const sanitized = validator.escape(userInput);
  document.getElementById('content').textContent = sanitized;
}