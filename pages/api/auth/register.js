// pages/api/auth/register.js
import bcrypt from 'bcryptjs';
import { query } from '../../../lib/db';
import { signToken } from '../../../lib/auth';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).end('Method Not Allowed');
  }

  const { username, password, role } = req.body;

  if (!username || !password || !role) {
    return res.status(400).json({ message: 'Username, password, role wajib' });
  }
  if (!['ADMIN', 'SELLER'].includes(role)) {
    return res.status(400).json({ message: 'Role tidak valid' });
  }

  try {
    const existing = await query(
      'SELECT id FROM users WHERE username = ?',
      [username]
    );
    if (existing.length > 0) {
      return res.status(400).json({ message: 'Username sudah dipakai' });
    }

    const hash = await bcrypt.hash(password, 10);
    const result = await query(
      'INSERT INTO users (username, password_hash, role) VALUES (?, ?, ?)',
      [username, hash, role]
    );

    const user = { id: result.insertId, username, role };
    const token = signToken(user);

    res.status(201).json({ user, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error register' });
  }
}
