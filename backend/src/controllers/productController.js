const Product = require("../models/Product");
const cloudinary = require("../config/cloudinary");
const uploadToCloudinary = require("../utils/uploadToCloudinary");

// @desc  Get all products (with optional filters: category, brand, search, featured)
// @route GET /api/products
const getProducts = async (req, res) => {
  try {
    const {
      category,
      brand,
      search,
      featured,
      page = 1,
      limit = 12,
    } = req.query;
    const query = { isActive: true };

    if (category) query.category = category;
    if (brand) query.brand = brand;
    if (featured) query.featured = featured === "true";
    if (search) query.name = { $regex: search, $options: "i" };

    const products = await Product.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Product.countDocuments(query);

    res.json({
      products,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Get single product by slug
// @route GET /api/products/:slug
const getProductBySlug = async (req, res) => {
  try {
    const product = await Product.findOne({
      slug: req.params.slug,
      isActive: true,
    });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Create product (admin only)
// @route POST /api/products
const createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      category,
      brand,
      price,
      discountPrice,
      stock,
      specs,
    } = req.body;

    let images = [];
    if (req.files && req.files.length > 0) {
      const uploads = await Promise.all(
        req.files.map((file) => uploadToCloudinary(file.buffer)),
      );
      images = uploads.map((result) => ({
        url: result.secure_url,
        publicId: result.public_id,
      }));
    }

    const product = await Product.create({
      name,
      description,
      category,
      brand,
      price,
      discountPrice,
      stock,
      specs: specs ? JSON.parse(specs) : undefined,
      images,
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc  Update product (admin only)
// @route PUT /api/products/:id
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const fields = [
      "name",
      "description",
      "category",
      "brand",
      "price",
      "discountPrice",
      "stock",
      "featured",
      "isActive",
    ];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) product[field] = req.body[field];
    });

    if (req.body.specs) product.specs = JSON.parse(req.body.specs);

    if (req.files && req.files.length > 0) {
      const uploads = await Promise.all(
        req.files.map((file) => uploadToCloudinary(file.buffer)),
      );
      const newImages = uploads.map((result) => ({
        url: result.secure_url,
        publicId: result.public_id,
      }));
      product.images.push(...newImages);
    }

    await product.save();
    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc  Delete product (admin only)
// @route DELETE /api/products/:id
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    for (const img of product.images) {
      if (img.publicId) await cloudinary.uploader.destroy(img.publicId);
    }

    await product.deleteOne();
    res.json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProducts,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
};
