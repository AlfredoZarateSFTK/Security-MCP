// Insecure JWT implementation
const jwt = require('jsonwebtoken');
const express = require('express');
const app = express();

// INSECURE: No expiration time
const token = jwt.sign({ userId: 123 }, 'secret123');

// INSECURE: Hardcoded secret
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization;
  jwt.verify(token, 'hardcoded-secret', (err, decoded) => {
    if (err) return res.status(401).send('Unauthorized');
    req.user = decoded;
    next();
  });
};

// INSECURE: No refresh token mechanism
app.post('/login', (req, res) => {
  const user = { id: 1, username: 'admin' };
  const accessToken = jwt.sign(user, 'secret');
  res.json({ token: accessToken });
});

// INSECURE: Token never expires
const longLivedToken = jwt.sign({ admin: true }, 'key123');