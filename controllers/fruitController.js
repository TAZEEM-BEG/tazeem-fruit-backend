import Fruit from "../models/fruitModel.js";

// @desc   Add a fruit
// @route  POST /api/fruits
// @access Public
const addFruit = async (req, res) => {
  try {
    const { name, price, unit, stock } = req.body;
    console.log("Incoming data: ", req.body);

    if (!name || price === undefined || !unit) {
      res.status(400);
      throw new Error("All fields required");
    }

    const fruit = await Fruit.create({ name, price, unit, stock });
    res.status(201).json(fruit);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// @desc   Get all fruits
// @route  GET /api/fruits
// @access Public
const getFruits = async (req, res) => {
  try {
    const fruits = await Fruit.find();
    res.json(fruits);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};


// ✅ Update Fruit
export const updateFruit = async (req, res) => {
  const { name, price, image } = req.body;
  const fruit = await Fruit.findById(req.params.id);

  if (fruit) {
    fruit.name = name || fruit.name;
    fruit.price = price || fruit.price;
    fruit.image = image || fruit.image;

    const updatedFruit = await fruit.save();
    res.json(updatedFruit);
  } else {
    res.status(404).json({ message: 'Fruit not found' });
  }
};

// ✅ Delete Fruit
export const deleteFruit = async (req, res) => {
  const fruit = await Fruit.findById(req.params.id);

  if (fruit) {
    await fruit.remove();
    res.json({ message: 'Fruit deleted successfully' });
  } else {
    res.status(404).json({ message: 'Fruit not found' });
  }
};
// ✅ Explicit named export
export { addFruit, getFruits };