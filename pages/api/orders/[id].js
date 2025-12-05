// pages/api/orders/[id].js
import { query } from '../../../lib/db';

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'PUT') {
    // body: { order_status?, payment_status? }
    const { order_status, payment_status } = req.body;

    if (!order_status && !payment_status) {
      return res
        .status(400)
        .json({ message: 'Nothing to update (order_status/payment_status)' });
    }

    try {
      const fields = [];
      const params = [];

      if (order_status) {
        fields.push('order_status = ?');
        params.push(order_status);
      }
      if (payment_status) {
        fields.push('payment_status = ?');
        params.push(payment_status);
      }

      params.push(id);

      const sql = `UPDATE orders SET ${fields.join(', ')} WHERE id = ?`;
      await query(sql, params);

      res.status(200).json({ message: 'Order updated' });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Error updating order' });
    }
  } else if (req.method === 'GET') {
    try {
      const order = await query(
        'SELECT * FROM orders WHERE id = ?',
        [id]
      );
      const items = await query(
        `SELECT oi.*, m.name 
         FROM order_items oi
         JOIN menu_items m ON oi.menu_item_id = m.id
         WHERE oi.order_id = ?`,
        [id]
      );
      if (!order.length) {
        return res.status(404).json({ message: 'Order not found' });
      }
      res.status(200).json({ order: order[0], items });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Error getting order' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'PUT']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
