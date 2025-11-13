import express from 'express';
import {addNewCartItem,getCartItem} from '../controllers/cartController.js';

const router = express.Router();


router.get('/',getCartItem);

router.post('/addNewItem',addNewCartItem)



export default router;
