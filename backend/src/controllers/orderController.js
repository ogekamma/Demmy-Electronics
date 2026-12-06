const Order = require("../models/Order");
const Product = require("../models/Product");

// @desc  Create order (called from checkout page, right before WhatsApp redirect)
// @route POST /api/orders
const createOrder = async (req, res) => {
  try {
    const { customerName, customerPhone, customerAddress, items } = req.body;

    if (!customerName || !customerPhone || !items || items.length === 0) {
      return res
        .status(400)
        .json({ message: "Name, phone, and at least one item are required" });
    }

    // Recalculate prices from DB — never trust prices sent from the frontend
    let totalAmount = 0;
    const verifiedItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return res
          .status(404)
          .json({ message: `Product not found: ${item.productId}` });
      }
      const price = product.discountPrice || product.price;
      totalAmount += price * item.quantity;

      verifiedItems.push({
        product: product._id,
        name: product.name,
        price,
        quantity: item.quantity,
      });
    }

    const order = await Order.create({
      customerName,
      customerPhone,
      customerAddress,
      items: verifiedItems,
      totalAmount,
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc  Get all orders (admin only)
// @route GET /api/orders
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Update order status (admin only)
// @route PUT /api/orders/:id/status
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = status;
    await order.save();
    res.json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { createOrder, getOrders, updateOrderStatus };
