import mongoose from "mongoose";

const connection = async ()=>{
    await mongoose.connect(process.env.MONGO_URI)
      .then(() => {
        console.log("DB was connected");
      })
      .catch((err) => {
        console.error(' MongoDB Connection Failed:', err);
      })}

      export default connection;