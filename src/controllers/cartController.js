import cartItems from "../model/cart.js";
import menuItems from "../model/menu.js";
// import { json } from "express";

 export const addNewCartItem = async(req,res)=>{
    try{
      const reqData = req.body;
      if(!reqData.productId){
        return res.status(404).json({message:'productId is missing'})
      }
      const item = await menuItems.findOne({_id:reqData.productId})
      console.log(item)
      const insertData = {
        // user_name:reqData?.userName,
        // phone_no:reqData?.phoneNo,
        total_price:reqData?.total_price,
        items:[{
        item_name:item?.item_name,
        item_price:item?.item_price,
        item_category:item?.item_category,
        discount_price:item?.discount_price,
        quantity:reqData?.quantity,
        item_img:item?.item_img,
        product_id:reqData?.productId
    }],
       is_active:true,
       is_deleted:false,
      }
      console.log(insertData);
      const newData = await cartItems.create(insertData);
      if(!newData){
        return res.status(400).json({message:'Failed to create cart item'})
      }
      res.status(201).json({
        message:'Item added to cart successfully',
        data:newData,
      })

    }catch(err){
        res.status(500).json({
            success: false,
            message: err.message}
        )
    }
}

export const getCartItem = async(req,res)=>{
    try{
       const allCartData = await cartItems.find({is_active:true,is_deleted:false});
       if(allCartData.length ==0){
         return res.status(404).json({message:'Data not found'})
       }
        res.status(200).json({message:'success',
            data:allCartData
        })

    }catch(err){
      res.status(500).json({
        message:err.message,
        success:false
    })
    }
}