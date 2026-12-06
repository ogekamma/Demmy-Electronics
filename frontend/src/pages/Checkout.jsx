import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import api from "../api/axios";
import { useCart } from "../context/CartContext";

// Your business WhatsApp number, international format, no + or leading 0
const WHATSAPP_NUMBER = "2348145697108";

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    customerName: "",
    customerPhone: "",
    customerAddress: "",
  });

  if (cartItems.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-semibold mb-2">Nothing to check out</h2>
        <Link
          to="/products"
          className="text-primary font-medium hover:underline"
        >
          Go back to shop
        </Link>
      </div>
    );
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const buildWhatsAppMessage = (order) => {
    const lines = [
      `*New Order*`,
      ``,
      `*Name:* ${form.customerName}`,
      `*Phone:* ${form.customerPhone}`,
      `*Address:* ${form.customerAddress || "N/A"}`,
      ``,
      `*Items:*`,
      ...order.items.map(
        (item) =>
          `- ${item.name} x${item.quantity} — ₦${(item.price * item.quantity).toLocaleString()}`,
      ),
      ``,
      `*Total: ₦${order.totalAmount.toLocaleString()}*`,
      `*Order ID:* ${order._id}`,
    ];
    return lines.join("\n");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.customerName || !form.customerPhone) {
      toast.error("Please fill in your name and phone number");
      return;
    }

    setSubmitting(true);

    try {
      const { data: order } = await api.post("/orders", {
        customerName: form.customerName,
        customerPhone: form.customerPhone,
        customerAddress: form.customerAddress,
        items: cartItems.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
      });

      const message = buildWhatsAppMessage(order);
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

      clearCart();
      window.location.href = whatsappUrl;
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-10">
      {/* Form */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold mb-6">Checkout</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="customerName"
              value={form.customerName}
              onChange={handleChange}
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              name="customerPhone"
              value={form.customerPhone}
              onChange={handleChange}
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              placeholder="08012345678"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Delivery Address <span className="text-gray-400">(optional)</span>
            </label>
            <textarea
              name="customerAddress"
              value={form.customerAddress}
              onChange={handleChange}
              rows={3}
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              placeholder="12 Allen Avenue, Ikeja, Lagos"
            />
          </div>

          <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={submitting}
            className="w-full bg-[#25D366] text-white py-3.5 rounded-lg font-medium hover:brightness-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {submitting ? "Placing order..." : "Place Order via WhatsApp"}
          </motion.button>

          <p className="text-xs text-gray-400 text-center">
            You'll be redirected to WhatsApp to confirm your order with us.
          </p>
        </form>
      </motion.div>

      {/* Order summary */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-gray-50 rounded-2xl p-6 h-fit"
      >
        <h2 className="font-semibold mb-4">Order Summary</h2>

        <div className="space-y-3">
          {cartItems.map((item) => (
            <div key={item.productId} className="flex justify-between text-sm">
              <span className="text-gray-600">
                {item.name}{" "}
                <span className="text-gray-400">x{item.quantity}</span>
              </span>
              <span className="font-medium">
                ${(item.price * item.quantity).toLocaleString()}
              </span>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between font-semibold">
          <span>Total</span>
          <span>${cartTotal.toLocaleString()}</span>
        </div>
      </motion.div>
    </div>
  );
};

export default Checkout;
