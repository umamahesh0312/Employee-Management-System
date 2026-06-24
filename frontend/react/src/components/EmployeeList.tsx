import type { Employee } from '../types/employee'
import { Link } from 'react-router-dom'

interface Props {
  employees: Employee[]
  onDelete: (id: string) => void
}

const EmployeeList = ({ employees, onDelete }: Props) => {
  return (
    <div className="card">
      <div className="card-header">
        <h2>Employee list</h2>
        <Link to="/employees/new" className="button">
          Add employee
        </Link>
      </div>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Position</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Hire date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee._id}>
              <td>{employee.name}</td>
              <td>{employee.email}</td>
              <td>{employee.position}</td>
              <td>{employee.department}</td>
              <td>{employee.salary}</td>
              <td>{employee.hireDate}</td>
              <td className="actions">
                <Link to={`/employees/${employee._id}/edit`} className="button small">
                  Edit
                </Link>
                <button type="button" className="button small danger" onClick={() => employee._id && onDelete(employee._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {employees.length === 0 && (
            <tr>
              <td colSpan={7} className="empty">
                No employees found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default EmployeeList
