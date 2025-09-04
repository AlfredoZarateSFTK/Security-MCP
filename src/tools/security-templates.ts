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
        enum: ['auth', 'api', 'database', 'validation', 'logging'],
        description: 'Componente de seguridad'
      }
    },
    required: ['technology', 'component']
  }
};

export const SECURITY_TEMPLATES = {
  nodejs: {
    auth: `// Autenticación JWT segura
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const authenticateToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.sendStatus(401);
  
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};`,
    validation: `// Validación de entrada segura
const validator = require('validator');

const validateInput = (input) => {
  return {
    email: validator.isEmail(input.email || ''),
    sanitized: validator.escape(input.text || '')
  };
};`
  },
  python: {
    auth: `# Autenticación segura con Flask-JWT
from flask_jwt_extended import jwt_required, get_jwt_identity
from werkzeug.security import check_password_hash

@jwt_required()
def protected_route():
    current_user = get_jwt_identity()
    return {"user": current_user}`,
    validation: `# Validación de entrada
import re
from html import escape

def validate_input(data):
    email_pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return {
        'email_valid': bool(re.match(email_pattern, data.get('email', ''))),
        'sanitized_text': escape(data.get('text', ''))
    }`
  }
};

export function getSecurityTemplate(technology: string, component: string): string {
  const techTemplates = (SECURITY_TEMPLATES as any)[technology];
  return techTemplates?.[component] || 
    `// Template no disponible para ${technology}/${component}`;
}