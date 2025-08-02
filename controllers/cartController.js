// @desc    Add item to cart
// @route   POST /api/cart
// @access  Public (or Private, depending on auth)
export const addToCart = async (req, res) => {
  try {
    const { name, price, quantity } = req.body;

    if (!name || !price || !quantity) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newItem = new Cart({ name, price, quantity });
    await newItem.save();

    res.status(201).json({ message: "Item added to cart", item: newItem });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// @desc    Get all cart items
// @route   GET /api/cart
// @access  Public
export const getCartItems = async (req, res) => {
  try {
    const items = await Cart.find();
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// @desc    Delete item from cart
// @route   DELETE /api/cart/:id
// @access  Public
export const deleteCartItem = async (req, res) => {
  try {
    const item = await Cart.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }
    res.json({ message: "Item deleted", item });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Make sure to import your Cart model
import Cart from "../models/cartModel.js";
