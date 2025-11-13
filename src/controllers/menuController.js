import menuItems from "../model/menu.js";
import mongoose from "mongoose";

export const getAllMenu = async (req, res) => {

    try {
    const allDishes = await menuItems.find({is_active:true,is_deleted:false});

        return res.status(200).json({
            sucess: true,
            count: allDishes.length,
            data: allDishes,
        })
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
};

export const getMenuById = async (req, res) => {
    {
        try {
            const menuId = req.params.id;
            if (!menuId || !mongoose.Types.ObjectId.isValid(menuId)) {
                return res.status(400).json({ message: "please provide the valid id" });
            }
            const menu = await menuItems.findById(menuId);
            if (!menu) {
                return res.status(404).json({ message: "menu is not found" })
            }
             return res.status(200).json(
                {
                    message: 'sucess',
                    data: menu,
                }
            )
            

        } catch (err) {
            res.status(500).json({ message: err.message })
            console.log(err.message);
            console.log("id is not mached")
        }
    }
}

export const addNewMenu = async (req, res) => {
    try {
        const reqData = req.body;

        console.log(reqData);

        const insertData = {
            item_name: reqData?.itemName,
            item_img: reqData?.itemImg,
            item_price: reqData?.itemPrice,
            description: reqData?.description,
            created_at: new Date(),
            updated_at: new Date(),
            discount_price: reqData?.discountPrice,
            category: reqData?.category,
            is_active: true,
            is_deleted:false,
        }
        const newData = await menuItems.create(insertData)
        return res.status(201).json({
            message: 'success',
            insertValue: newData,
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
        console.log(err.message);
    }
};

// export const upDateMenu = async(req,res)=>{
//     try{
//         const updateMenuId = req.parems.id;
//         if(!updateMenuId || !mongoose.Types.ObjectId.isValid(updateMenuId)){
//          return res.status(400).json({message:"Provide the valide id"});
//         }

//          const getUpdateMenu = await menuItems.findById(updateMenuId);
//         if(!getUpdateMenu){
//             return res.status(404).json({message:"the menu was not found"})
//         }

        

//     }catch(err){

//     }
// }

export const deleteMenu = async(req,res)=>{
    try{
        const reqId = req.params.id;
        if(!reqId || !mongoose.Types.ObjectId.isValid(reqId)){
            return res.status(400).json({ message:"provide the valid id "})
        }
        
        const deleteMenu = await menuItems.findByIdAndUpdate(reqId,{
            $set:{
                is_active:false,
                is_deleted:true
            }
        });
        if(!deleteMenu){
            return res.status(404).json({ message:"Menu Not Found"});
        }
          return res.status(200).json({ message: 'Successfully Deleted'});

    }catch(err){
        res.status(500).json({message:err.message})
    }
}