// lib/auth.js
import jwt from 'jsonwebtoken';
import { query } from './db';

const JWT_SECRET = process.env.JWT_SECRET;

export function signToken(user) {
  return jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    JWT_SECRET,
    { expiresIn: '1d' }
  );
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (e) {
    return null;
  }
}

// helper: ambil user dari Authorization: Bearer <token>
export async function getUserFromRequest(req) {
  const auth = req.headers.authorization || '';
  const parts = auth.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') return null;
  const token = parts[1];
  const payload = verifyToken(token);
  if (!payload) return null;

  const rows = await query(
    'SELECT id, username, role FROM users WHERE id = ?',
    [payload.id]
  );
  return rows[0] || null;
}
