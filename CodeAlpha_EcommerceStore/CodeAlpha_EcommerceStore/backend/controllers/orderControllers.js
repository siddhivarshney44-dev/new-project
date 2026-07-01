const Order = require('../models/Order');

exports.createOrder = async (req, res) => {
  try {
    const { items, total, address } = req.body;
    const order = await Order.create({ user: req.user.id, items, total, address });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getUserOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).populate('items.product');
  res.json(orders);
};