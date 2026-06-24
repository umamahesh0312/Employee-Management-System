import mongoose from 'mongoose'

const employeeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, unique: true },
    position: { type: String, required: true, trim: true },
    department: { type: String, required: true, trim: true },
    salary: { type: Number, required: true, min: 0 },
    hireDate: { type: String, required: true },
  },
  { timestamps: true }
)

const Employee = mongoose.model('Employee', employeeSchema)
export default Employee
