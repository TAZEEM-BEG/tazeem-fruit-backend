import Message from "../models/messageModel.js";

export const sendMessage = async (req, res) => {
  const { name, email, message } = req.body;
  const msg = await Message.create({ name, email, message });
  res.status(201).json({ message: "Message sent", msg });
};

export const getMessages = async (req, res) => {
  const messages = await Message.find();
  res.json(messages);
};
