// pages/api/orders/index.js
import { query } from '../../../lib/db';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const { today } = req.query;

    try {
      let sql =
        'SELECT id, customer_name, total, payment_method, payment_status, queue_number, order_status, created_at FROM orders';
      const params = [];

      if (today === '1') {
        sql += ' WHERE DATE(created_at) = CURDATE()';
      }

      sql += ' ORDER BY created_at DESC';

      const orders = await query(sql, params);
      res.status(200).json(orders);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Error getting orders' });
    }
  } else if (req.method === 'POST') {
    // body: { customer_name, items: [{ id, quantity, price }], payment_method }
    const { customer_name, items, payment_method } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const payMethod = payment_method === 'QRIS' ? 'QRIS' : 'CASH';

    try {
      const total = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      // queue per hari
      const rows = await query(
        'SELECT COALESCE(MAX(queue_number), 0) + 1 AS nextQueue FROM orders WHERE DATE(created_at) = CURDATE()',
        []
      );
      const nextQueue = rows[0].nextQueue || 1;

      const result = await query(
        'INSERT INTO orders (customer_name, total, payment_method, payment_status, queue_number, order_status) VALUES (?, ?, ?, ?, ?, ?)',
        [customer_name || 'KIOSK', total, payMethod, 'PAID', nextQueue, 'NEW']
      );

      const orderId = result.insertId;

      for (const item of items) {
        await query(
          'INSERT INTO order_items (order_id, menu_item_id, quantity, price_each) VALUES (?, ?, ?, ?)',
          [orderId, item.id, item.quantity, item.price]
        );
      }

      res.status(201).json({
        message: 'Order created',
        orderId,
        queueNumber: nextQueue,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Error creating order' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
