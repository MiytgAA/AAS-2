import { query } from '../../../lib/db';

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'PUT') {
    const { name, price, category, image_url } = req.body;
    try {
      await query(
        'UPDATE menu_items SET name = ?, price = ?, category = ?, image_url = ? WHERE id = ?',
        [name, price, category, image_url || null, id]
      );
      res.status(200).json({ message: 'Updated' });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Error updating menu item' });
    }
  } else if (req.method === 'DELETE') {
    try {
      await query('DELETE FROM menu_items WHERE id = ?', [id]);
      res.status(200).json({ message: 'Deleted' });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Error deleting menu item' });
    }
  } else {
    res.setHeader('Allow', ['PUT', 'DELETE']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
