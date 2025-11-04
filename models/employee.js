import {Schema, model} from "mongoose";

const employeeSchema = new Schema({
    
    email: {
        type: String,
        unique: true,
        required: true
    },

    password: {
    type: String,
    required: true, 
    },

    name: {
        type: String,
        required: true
    }
});

const Employee = model('Employee', employeeSchema);
export default Employee;