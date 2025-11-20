import mongoose from "mongoose";
const studentSchema = new mongoose.Schema({
    name : {
        type : String, required : true
    },
    age : {
        type : Number, required : true
    },
    email : {
        type : String, required : true , unique : true
    },
    cours : [String]
})

const Student = mongoose.model('students', studentSchema)
export default Student;