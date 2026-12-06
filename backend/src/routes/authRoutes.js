const express = require("express");
const { loginAdmin, getMe } = require("../controllers/authController");
const { protect } = require("../middleware/auth");

const router = express.Router();

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login as admin
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 example: admin@shop.com
 *               password:
 *                 type: string
 *                 example: ademola123
 *     responses:
 *       200:
 *         description: Login successful, returns JWT token
 *       401:
 *         description: Invalid email or password
 */
router.post("/login", loginAdmin);

/**
 * @swagger
 * /auth/me:
 *   get:
 *     summary: Get logged-in admin profile
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Admin profile returned
 *       401:
 *         description: Not authorized
 */
router.get("/me", protect, getMe);

module.exports = router;
