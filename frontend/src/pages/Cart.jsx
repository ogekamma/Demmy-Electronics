import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiTrash2 } from "react-icons/fi";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-semibold mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-6">
          Browse our gadgets and add something you like.
        </p>
        <Link
          to="/products"
          className="inline-block bg-signal text-white px-6 py-3 rounded-lg font-medium hover:bg-signal-dark transition-colors"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      <div className="space-y-4">
        <AnimatePresence>
          {cartItems.map((item) => (
            <motion.div
              key={item.productId}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-4 bg-white border border-gray-100 rounded-xl p-4 shadow-sm"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-lg bg-gray-50"
              />

              <div className="flex-1 min-w-0">
                <h3 className="font-medium truncate">{item.name}</h3>
                <p className="text-signal font-semibold mt-1">
                  ${item.price.toLocaleString()}
                </p>
              </div>

              <div className="flex items-center border rounded-lg">
                <button
                  onClick={() =>
                    updateQuantity(item.productId, item.quantity - 1)
                  }
                  className="px-3 py-1 text-gray-500 hover:bg-gray-50"
                >
                  −
                </button>
                <span className="px-3">{item.quantity}</span>
                <button
                  onClick={() =>
                    updateQuantity(
                      item.productId,
                      Math.min(item.stock, item.quantity + 1),
                    )
                  }
                  className="px-3 py-1 text-gray-500 hover:bg-gray-50"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => removeFromCart(item.productId)}
                className="text-gray-400 hover:text-red-500 transition-colors p-2"
                aria-label="Remove item"
              >
                <FiTrash2 size={18} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-8 border-t pt-6 flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm">Total</p>
          <p className="text-2xl font-bold">${cartTotal.toLocaleString()}</p>
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/checkout")}
          className="bg-signal text-white px-8 py-3 rounded-lg font-medium hover:bg-signal-dark transition-colors"
        >
          Proceed to Checkout
        </motion.button>
      </div>
    </div>
  );
};

export default Cart;
