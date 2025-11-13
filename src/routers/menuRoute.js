import express from 'express';
import {getAllMenu,getMenuById,addNewMenu,deleteMenu } from '../controllers/menuController.js';

const router = express.Router();

router.get('/',getAllMenu);

router.get('/:id',getMenuById);

router.post('/addMenu',addNewMenu);

router.patch('/deleteMenu/:id',deleteMenu );

export default router;
