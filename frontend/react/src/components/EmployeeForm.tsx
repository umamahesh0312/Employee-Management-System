import { FormEvent, useState, useEffect } from 'react'
import type { Employee } from '../types/employee'

interface Props {
  initialData: Employee
  onSubmit: (employee: Employee) => void
  submitLabel: string
}

const EmployeeForm = ({ initialData, onSubmit, submitLabel }: Props) => {
  const [employee, setEmployee] = useState<Employee>(initialData)

  useEffect(() => {
    setEmployee(initialData)
  }, [initialData])

  const handleChange = (field: keyof Employee, value: string) => {
    setEmployee((prev) => ({
      ...prev,
      [field]: field === 'salary' ? Number(value) : value,
    }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit(employee)
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>
        Name
        <input
          type="text"
          value={employee.name}
          required
          onChange={(e) => handleChange('name', e.target.value)}
        />
      </label>
      <label>
        Email
        <input
          type="email"
          value={employee.email}
          required
          onChange={(e) => handleChange('email', e.target.value)}
        />
      </label>
      <label>
        Position
        <input
          type="text"
          value={employee.position}
          required
          onChange={(e) => handleChange('position', e.target.value)}
        />
      </label>
      <label>
        Department
        <input
          type="text"
          value={employee.department}
          required
          onChange={(e) => handleChange('department', e.target.value)}
        />
      </label>
      <label>
        Salary
        <input
          type="number"
          value={employee.salary}
          required
          onChange={(e) => handleChange('salary', e.target.value)}
        />
      </label>
      <label>
        Hire Date
        <input
          type="date"
          value={employee.hireDate}
          required
          onChange={(e) => handleChange('hireDate', e.target.value)}
        />
      </label>
      <button type="submit">{submitLabel}</button>
    </form>
  )
}

export default EmployeeForm
