import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FiX } from "react-icons/fi";
import api from "../../api/axios";

const categories = ["phone", "laptop", "tablet", "accessory", "other"];

const ProductFormModal = ({ product, onClose, onSaved }) => {
  const isEditing = !!product;
  const [submitting, setSubmitting] = useState(false);
  const [images, setImages] = useState([]);
  const [form, setForm] = useState({
    name: product?.name || "",
    description: product?.description || "",
    category: product?.category || "phone",
    brand: product?.brand || "",
    price: product?.price || "",
    discountPrice: product?.discountPrice || "",
    stock: product?.stock ?? "",
    featured: product?.featured || false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (value !== "") formData.append(key, value);
    });
    images.forEach((file) => formData.append("images", file));

    try {
      if (isEditing) {
        await api.put(`/products/${product._id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Product updated");
      } else {
        await api.post("/products", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Product created");
      }
      onSaved();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to save product");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">
            {isEditing ? "Edit Product" : "Add Product"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <FiX size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Product name"
            required
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5"
          />

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Description"
            required
            rows={3}
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5"
          />

          <div className="grid grid-cols-2 gap-3">
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="border border-gray-200 rounded-lg px-4 py-2.5"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>

            <input
              name="brand"
              value={form.brand}
              onChange={handleChange}
              placeholder="Brand"
              required
              className="border border-gray-200 rounded-lg px-4 py-2.5"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <input
              name="price"
              type="number"
              value={form.price}
              onChange={handleChange}
              placeholder="Price"
              required
              className="border border-gray-200 rounded-lg px-4 py-2.5"
            />
            <input
              name="discountPrice"
              type="number"
              value={form.discountPrice}
              onChange={handleChange}
              placeholder="Discount (optional)"
              className="border border-gray-200 rounded-lg px-4 py-2.5"
            />
            <input
              name="stock"
              type="number"
              value={form.stock}
              onChange={handleChange}
              placeholder="Stock"
              required
              className="border border-gray-200 rounded-lg px-4 py-2.5"
            />
          </div>

          <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer select-none">
            <input
              type="checkbox"
              name="featured"
              checked={form.featured}
              onChange={handleChange}
              className="w-4 h-4 accent-signal rounded"
            />
            Feature this product on the homepage
          </label>

          <div>
            <label className="block text-sm text-gray-500 mb-1">
              {isEditing ? "Add more images (optional)" : "Images"}
            </label>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => setImages(Array.from(e.target.files))}
              className="w-full text-sm"
            />
          </div>

          <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={submitting}
            className="w-full bg-signal text-white py-3 rounded-lg font-medium hover:bg-signal-dark transition-colors disabled:opacity-60 mt-2"
          >
            {submitting
              ? "Saving..."
              : isEditing
                ? "Save Changes"
                : "Create Product"}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};

export default ProductFormModal;
