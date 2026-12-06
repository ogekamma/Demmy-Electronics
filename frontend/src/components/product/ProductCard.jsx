import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiShoppingCart } from "react-icons/fi";
import toast from "react-hot-toast";
import { useCart } from "../../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const displayPrice = product.discountPrice || product.price;
  const hasDiscount =
    product.discountPrice && product.discountPrice < product.price;
  const outOfStock = product.stock === 0;

  const handleAddToCart = (e) => {
    e.preventDefault(); // stop the parent <Link> from navigating
    e.stopPropagation();
    addToCart(product, 1);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="group relative bg-white rounded-2xl shadow-sm hover:shadow-lg border border-gray-100 overflow-hidden"
    >
      <Link to={`/products/${product.slug}`}>
        <div className="aspect-square bg-gray-50 overflow-hidden">
          <img
            src={product.images?.[0]?.url || "/placeholder.png"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        <div className="p-4 pb-16">
          <p className="text-xs text-gray-400 uppercase tracking-wide">
            {product.brand}
          </p>
          <h3 className="font-medium text-gray-900 truncate mt-1">
            {product.name}
          </h3>

          <div className="flex items-center gap-2 mt-2">
            <span className="font-semibold text-signal">
              ${displayPrice.toLocaleString()}
            </span>
            {hasDiscount && (
              <span className="text-sm text-gray-400 line-through">
                ${product.price.toLocaleString()}
              </span>
            )}
          </div>

          {outOfStock && (
            <span className="text-xs text-red-500 font-medium mt-1 block">
              Out of stock
            </span>
          )}
        </div>
      </Link>

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={handleAddToCart}
        disabled={outOfStock}
        className="absolute bottom-4 left-4 right-4 flex items-center justify-center gap-2 bg-ink text-white text-sm font-medium py-2.5 rounded-lg hover:bg-signal transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <FiShoppingCart size={15} />
        {outOfStock ? "Out of Stock" : "Add to Cart"}
      </motion.button>
    </motion.div>
  );
};

export default ProductCard;
