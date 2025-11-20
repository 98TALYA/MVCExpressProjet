import { Router } from "express";
import { createStudent, DeleteStudent, getStudentbyid  } from "../controllers/studentController.js";
const routes = Router();

routes.post("/student",createStudent) 
routes.delete("/student/:idstring",DeleteStudent)
routes.get("/student/:idstudent",getStudentbyid)


export default routes;