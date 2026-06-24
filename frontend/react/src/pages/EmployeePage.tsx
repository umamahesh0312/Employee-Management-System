import { useEffect, useState } from 'react'
import { getEmployees, deleteEmployee } from '../services/employeeService'
import EmployeeList from '../components/EmployeeList'
import type { Employee } from '../types/employee'

const EmployeePage = () => {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadEmployees = async () => {
      try {
        const data = await getEmployees()
        setEmployees(data)
      } catch (err) {
        setError('Unable to load employees')
      } finally {
        setLoading(false)
      }
    }

    loadEmployees()
  }, [])

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this employee?')) {
      return
    }

    try {
      await deleteEmployee(id)
      setEmployees((current) => current.filter((employee) => employee._id !== id))
    } catch (err) {
      setError('Unable to delete employee')
    }
  }

  if (loading) {
    return <div className="page">Loading employees...</div>
  }

  if (error) {
    return <div className="page error">{error}</div>
  }

  return (
    <div className="page">
      <EmployeeList employees={employees} onDelete={handleDelete} />
    </div>
  )
}

export default EmployeePage
