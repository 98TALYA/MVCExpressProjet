import mongoose from "mongoose";
const dbConexion = process.env.DATABASE_CONNECTION_STRING;
const database = mongoose.connect(dbConexion,{
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then (()=> console.log("dbConexion true"));
export default(database)