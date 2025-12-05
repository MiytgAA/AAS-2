import { query } from '../../../lib/db';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const rows = await query('SELECT * FROM menu_items', []);
      res.status(200).json(rows);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Error getting menu' });
    }
  } else if (req.method === 'POST') {
    const { name, price, category, image_url } = req.body;
    if (!name || !price || !category) {
      return res.status(400).json({ message: 'Missing fields' });
    }
    try {
      const result = await query(
        'INSERT INTO menu_items (name, price, category, image_url) VALUES (?, ?, ?, ?)',
        [name, price, category, image_url || null]
      );
      res.status(201).json({ id: result.insertId, name, price, category, image_url });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Error creating menu item' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
