import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import api from "../api/axios";
import { useCart } from "../context/CartContext";

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/products/${slug}`);
        setProduct(data);
      } catch (error) {
        toast.error("Product not found");
        navigate("/products");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center text-gray-400">
        Loading...
      </div>
    );
  }

  if (!product) return null;

  const displayPrice = product.discountPrice || product.price;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-10">
      {/* Image gallery */}
      <div>
        <div className="aspect-square bg-gray-50 rounded-2xl overflow-hidden mb-4">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeImage}
              src={product.images?.[activeImage]?.url}
              alt={product.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>
        </div>
        <div className="flex gap-3">
          {product.images?.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveImage(i)}
              className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${
                activeImage === i ? "border-signal" : "border-transparent"
              }`}
            >
              <img
                src={img.url}
                alt=""
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Product info */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <p className="text-sm text-gray-400 uppercase tracking-wide">
          {product.brand}
        </p>
        <h1 className="text-2xl font-bold mt-1">{product.name}</h1>

        <div className="flex items-center gap-3 mt-4">
          <span className="text-2xl font-semibold text-signal">
            ${displayPrice.toLocaleString()}
          </span>
          {product.discountPrice && (
            <span className="text-gray-400 line-through">
              ${product.price.toLocaleString()}
            </span>
          )}
        </div>

        <p className="text-gray-600 mt-4 leading-relaxed">
          {product.description}
        </p>

        {product.specs && Object.keys(product.specs).length > 0 && (
          <div className="mt-6 border-t pt-4">
            <h3 className="font-medium mb-2">Specifications</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              {Object.entries(product.specs).map(([key, value]) => (
                <li
                  key={key}
                  className="flex justify-between border-b border-gray-100 py-1"
                >
                  <span className="text-gray-400">{key}</span>
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex items-center gap-4 mt-8">
          <div className="flex items-center border rounded-lg">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="px-3 py-2 text-gray-500 hover:bg-gray-50"
            >
              −
            </button>
            <span className="px-4">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="px-3 py-2 text-gray-500 hover:bg-gray-50"
            >
              +
            </button>
          </div>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="flex-1 bg-signal text-white py-3 rounded-lg font-medium hover:bg-signal-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default ProductDetail;
