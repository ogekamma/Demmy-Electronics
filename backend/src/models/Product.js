const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: ["phone", "laptop", "tablet", "accessory", "other"],
    },
    brand: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    discountPrice: { type: Number, min: 0 },
    stock: { type: Number, required: true, default: 0, min: 0 },
    images: [
      {
        url: { type: String, required: true },
        publicId: { type: String }, // for cloudinary deletion
      },
    ],
    specs: {
      type: Map,
      of: String, // e.g. { "RAM": "8GB", "Storage": "256GB", "Color": "Black" }
    },
    featured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

// Auto-generate slug from name if not provided
productSchema.pre("validate", function () {
  if (this.name && !this.slug) {
    this.slug = this.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }

});

module.exports = mongoose.model("Product", productSchema);
