import express from 'express';
import { getAllOrders,getOrdersById,addNewOrders } from '../controllers/ordersController.js'

const router = express.Router();

router.get("/",getAllOrders);

router.get("/:id",getOrdersById);

router.post("/add",addNewOrders);

export default router;