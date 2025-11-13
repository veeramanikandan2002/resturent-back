import mongoose from "mongoose";

const menuSchema = new mongoose.Schema({
    item_name:{type:String},
    item_img:{type:String},
    item_price:{type:Number},
    description:{type:String},
    created_at:{ type:Date},
    updated_at:{type:Date},
    discount_price:{type:Number},
    category:{type:String},
    is_active:{type:Boolean},
    is_deleted:{type:Boolean},
}
);

const menuItems = mongoose.model('menuItems',menuSchema);
export default menuItems;
