import mongoose, { disconnect } from "mongoose";

const orderSchema = new mongoose.Schema({ 

    user_name:{ type:String },
    phone_no:{ type:Number },
    items:[{
        item_name:{ type:String },
        item_price:{ type:Number },
        item_category:{ type:String },
        discount_price:{ type:Number },
        quantity:{ type:Number,default:1,min:1}
    }],
    total_price:{type:Number },
    is_active:{type:Boolean },
    order_status:{
        type:String,
        enum:["placed", "preparing", "ready", "delivered", "cancelled"],
        default:'placed'
    },
    payment_status:{
     type:String,
     enum: ["pending", "paid", "failed"],
     default:'pending'
    },
    table_no:{type:Number},
    is_deleted:{type:Boolean}
},
 { timestamps: true }
);

 const BookingOrders = mongoose.model('orders',orderSchema);
 export default BookingOrders;