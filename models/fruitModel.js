import mongoose from "mongoose";

const fruitSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  unit: { type: String, required: true }, // e.g. Kg, Dozen
  image: { type: String }
});

const Fruit = mongoose.model("Fruit", fruitSchema);
export default Fruit;
