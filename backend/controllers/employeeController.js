import Employee from '../models/Employee.js'

export const getEmployees = async (req, res) => {
  const employees = await Employee.find().sort({ createdAt: -1 })
  res.json(employees)
}

export const getEmployee = async (req, res) => {
  const { id } = req.params
  const employee = await Employee.findById(id)
  if (!employee) {
    return res.status(404).json({ message: 'Employee not found' })
  }
  res.json(employee)
}

export const createEmployee = async (req, res) => {
  const { name, email, position, department, salary, hireDate } = req.body
  const employee = new Employee({ name, email, position, department, salary, hireDate })
  const saved = await employee.save()
  res.status(201).json(saved)
}

export const updateEmployee = async (req, res) => {
  const { id } = req.params
  const { name, email, position, department, salary, hireDate } = req.body
  const employee = await Employee.findByIdAndUpdate(
    id,
    { name, email, position, department, salary, hireDate },
    { new: true, runValidators: true }
  )
  if (!employee) {
    return res.status(404).json({ message: 'Employee not found' })
  }
  res.json(employee)
}

export const deleteEmployee = async (req, res) => {
  const { id } = req.params
  const employee = await Employee.findByIdAndDelete(id)
  if (!employee) {
    return res.status(404).json({ message: 'Employee not found' })
  }
  res.json({ message: 'Employee deleted' })
}
