import BookingOrders from "../model/orders.js";
import mongoose from "mongoose";

export const getAllOrders = async(req,res)=>{
    try{
        const status = req.query.status;
        console.log(status);
        const filter = {is_active:true,is_deleted:false}
        if(status){
            filter.order_status = status;
        }
        const allOrders = await BookingOrders.find(filter).sort({createdAt:-1});
        console.log(allOrders)
        if(allOrders.length==0){
            return res.status(404).json({message:"No Order Found"});
        }
        res.status(200).json({ message:"sucsess",data:allOrders });

    }catch(err){
       return res.status(500).json({message:err?.message})
    }
}



export const getOrdersById = async(req,res)=>{
    try{
        const orderId  = req?.params?.id;
        if(!orderId || !mongoose.Types.ObjectId.inValid(orderId)){
            return res.status(400).json({message:'provide the valid id'});
        }
        const order = await BookingOrders.findById(orderId);
        if(order.length===0){
            return res.status(404).json({message:'Order not Found'});
        }
        res.status(200).json({message:'success',data:order})

    }catch(err){
       return res.status(500).json({message:err?.message})
    }
}

export const addNewOrders = async(req,res)=>{
    try{
      const reqData = req.body;
      if(!reqData){
        return res.status(400).json({message:'invalid data'})
      }
        const insertData = {
            user_name: reqData?.name,
            phone_no: reqData?.phoneNo,
            items: [{
                item_name: reqData?.itemName,
                item_price: reqData?.itemPrice,
                item_category: reqData?.itemCategory,
                disconnect_price: reqData?.disconnectPrice,
                quantity: reqData?.quantity
            }],
            
            total_price: reqData?.totalPrice,
            table_no: reqData?.tableNo,
            is_active: true,
            is_deleted: false,
        }
        const newData = await BookingOrders.create(insertData);
       return res.status(200).json({message:'sucess',data:newData})
      
    }catch(err){
         return res.status(500).json({message:err?.message})
    }
}