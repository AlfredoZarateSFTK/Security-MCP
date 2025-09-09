// Insecure HTTPS configuration example
const express = require('express');
const https = require('https');
const fs = require('fs');

const app = express();

// INSECURE: Disabling certificate validation
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

// INSECURE: Using HTTP instead of HTTPS
app.listen(80, () => {
  console.log('Server running on HTTP port 80');
});

// INSECURE: No HSTS headers
app.get('/', (req, res) => {
  res.send('Hello World');
});

// INSECURE: Allowing unauthorized certificates
const options = {
  key: fs.readFileSync('server.key'),
  cert: fs.readFileSync('server.crt'),
  rejectUnauthorized: false
};