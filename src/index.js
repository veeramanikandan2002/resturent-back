import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js'
import menuRoutes from './routers/menuRoute.js'
import orderRoutes from './routers/ordersRoute.js'
import cartRoutes from './routers/cartRoute.js'
import cors from 'cors';

dotenv.config();
connectDB();

const app = express();
const PORT = 3000;
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json())//middleware

app.use('/menu',menuRoutes);//middleware
app.use('/orders',orderRoutes);
app.use('/cart',cartRoutes)

app.listen(PORT,()=>{
    console.log("the srever is running in "+PORT);
})