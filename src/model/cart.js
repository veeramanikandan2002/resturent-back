import mongoose from "mongoose";

const cartSchema =  mongoose.Schema({
    // user_name:{ type:String },
    // phone_no:{ type:Number },
    items:[{
        product_id:{type: mongoose.Schema.Types.ObjectId,ref:"menuItems"},
        item_name:{ type:String },
        item_price:{ type:Number },
        item_category:{ type:String },
        discount_price:{ type:Number },
        quantity:{ type:Number,default:1,min:1}
    }],
    total_price:{type:Number },
    is_active:{type:Boolean },
    
    table_no:{type:Number},
    is_deleted:{type:Boolean}
},
{ timestamps: true }
);

const cartItems = mongoose.model('cartItems',cartSchema);
export default cartItems;