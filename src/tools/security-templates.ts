import { Tool } from '@modelcontextprotocol/sdk/types.js';

export const securityTemplatesTool: Tool = {
  name: 'get_security_template',
  description: 'Obtiene templates de código seguro para diferentes tecnologías',
  inputSchema: {
    type: 'object',
    properties: {
      technology: { 
        type: 'string', 
        enum: ['nodejs', 'python', 'java', 'react', 'dotnet'],
        description: 'Tecnología para la cual generar el template'
      },
      component: {
        type: 'string',
        enum: ['auth', 'api', 'database', 'validation', 'logging', 'https'],
        description: 'Componente de seguridad'
      }
    },
    required: ['technology', 'component']
  }
};

export const SECURITY_TEMPLATES = {
  nodejs: {
    auth: `// Autenticación JWT con refresh tokens
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

// Generar tokens
const generateTokens = (user) => {
  const accessToken = jwt.sign(
    { userId: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '15m' }
  );
  
  const refreshToken = jwt.sign(
    { userId: user.id },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: '7d' }
  );
  
  return { accessToken, refreshToken };
};

// Middleware de autenticación
const authenticateToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.sendStatus(401);
  
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Renovar token
const refreshAccessToken = (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.sendStatus(401);
  
  jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    
    const accessToken = jwt.sign(
      { userId: user.userId },
      process.env.JWT_SECRET,
      { expiresIn: '15m' }
    );
    
    res.json({ accessToken });
  });
};`,
    validation: `// Validación de entrada segura
const validator = require('validator');

const validateInput = (input) => {
  return {
    email: validator.isEmail(input.email || ''),
    sanitized: validator.escape(input.text || '')
  };
};`,
    https: `// Configuración HTTPS segura
const https = require('https');
const fs = require('fs');
const helmet = require('helmet');

// Certificados SSL
const options = {
  key: fs.readFileSync(process.env.SSL_KEY || 'certs/server.key'),
  cert: fs.readFileSync(process.env.SSL_CERT || 'certs/server.crt')
};

// Configurar Express con HTTPS
app.use(helmet({
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  }
}));

https.createServer(options, app).listen(443, () => {
  console.log('HTTPS Server running on port 443');
});`
  },
  python: {
    auth: `# Autenticación JWT con refresh tokens
from flask import Flask, request, jsonify
from flask_jwt_extended import (
    JWTManager, jwt_required, create_access_token,
    create_refresh_token, get_jwt_identity
)
from datetime import timedelta

app = Flask(__name__)
app.config['JWT_SECRET_KEY'] = 'your-secret-key'
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(minutes=15)
app.config['JWT_REFRESH_TOKEN_EXPIRES'] = timedelta(days=7)

jwt = JWTManager(app)

@app.route('/login', methods=['POST'])
def login():
    username = request.json.get('username')
    password = request.json.get('password')
    
    # Validar credenciales
    if validate_user(username, password):
        access_token = create_access_token(identity=username)
        refresh_token = create_refresh_token(identity=username)
        return jsonify({
            'access_token': access_token,
            'refresh_token': refresh_token
        })
    
    return jsonify({'error': 'Invalid credentials'}), 401

@app.route('/refresh', methods=['POST'])
@jwt_required(refresh=True)
def refresh():
    current_user = get_jwt_identity()
    new_token = create_access_token(identity=current_user)
    return jsonify({'access_token': new_token})

@app.route('/protected', methods=['GET'])
@jwt_required()
def protected():
    current_user = get_jwt_identity()
    return jsonify({'user': current_user})`,
    validation: `# Validación de entrada
import re
from html import escape

def validate_input(data):
    email_pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return {
        'email_valid': bool(re.match(email_pattern, data.get('email', ''))),
        'sanitized_text': escape(data.get('text', ''))
    }`,
    https: `# Configuración HTTPS con Flask
from flask import Flask
from flask_talisman import Talisman
import ssl

app = Flask(__name__)

# Configurar HTTPS y headers de seguridad
Talisman(app, force_https=True)

# Contexto SSL
context = ssl.SSLContext(ssl.PROTOCOL_TLSv1_2)
context.load_cert_chain('certs/server.crt', 'certs/server.key')

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=443, ssl_context=context)`
  }
};

export function getSecurityTemplate(technology: string, component: string): string {
  const techTemplates = (SECURITY_TEMPLATES as any)[technology];
  return techTemplates?.[component] || 
    `// Template no disponible para ${technology}/${component}`;
}