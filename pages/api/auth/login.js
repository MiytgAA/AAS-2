// pages/api/auth/login.js
import bcrypt from 'bcryptjs';
import { query } from '../../../lib/db';
import { signToken } from '../../../lib/auth';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).end('Method Not Allowed');
  }

  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username & password wajib' });
  }

  try {
    const rows = await query(
      'SELECT * FROM users WHERE username = ?',
      [username]
    );
    if (rows.length === 0) {
      return res.status(400).json({ message: 'User tidak ditemukan' });
    }
    const user = rows[0];

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return res.status(400).json({ message: 'Password salah' });
    }

    const cleanUser = { id: user.id, username: user.username, role: user.role };
    const token = signToken(cleanUser);

    res.status(200).json({ user: cleanUser, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error login' });
  }
}
