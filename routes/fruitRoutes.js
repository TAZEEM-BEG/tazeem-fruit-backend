import express from "express";
import { addFruit, getFruits, updateFruit, deleteFruit} from "../controllers/fruitController.js";

const router = express.Router();
router.post("/", addFruit);
router.get("/", getFruits);
router.route('/:id').put(updateFruit).delete(deleteFruit);


export default router;
