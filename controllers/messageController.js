// controllers/messageController.js

import Message from "../models/messageModel.js";

// @desc    Send a message from contact form
// @route   POST /api/messages
// @access  Public
export const sendMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const msg = await Message.create({ name, email, message });

    res.status(201).json({ message: "Message sent successfully", msg });
  } catch (error) {
    console.error("Send message error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
