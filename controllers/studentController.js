import Student from "../models/studentModel.js"


 const createStudent = async (req,res) => { 
    try{
    const newStudent = await Student.create(req.body);
    res.json(newStudent)
   } catch(error){

    res.json({message:error.message})
   }
   
} 
const DeleteStudent = async (req,res) => { 
try {
    await Student.findByIdAndDelete(req.params.idstring)
    res.json({message:"Student is Delete"})
} catch (error) {
    res.json({message:error.message})
}
}

const getStudentbyid = async (req,res) => { 
    try {
        const student = await Student.findById(req.params.idstudent)
        if (student) res.json({student})
               
         res.json({message:"Student not found"})
    } catch (error) {
        res.json({message:error.message})
    }
}



 export {createStudent,DeleteStudent,getStudentbyid};
