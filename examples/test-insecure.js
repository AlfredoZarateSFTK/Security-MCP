// Archivo con código inseguro para probar
const password = "hardcoded123";
const apiKey = 'sk-1234567890abcdef';

function login(userId) {
  const query = "SELECT * FROM users WHERE id = " + userId;
  return database.execute(query);
}

function displayContent(userInput) {
  document.getElementById('content').innerHTML = userInput;
}

const jwt = require('jsonwebtoken');
const token = jwt.sign({user: 'admin'}, 'secret123'); 