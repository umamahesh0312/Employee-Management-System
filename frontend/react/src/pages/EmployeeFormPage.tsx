import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import EmployeeForm from '../components/EmployeeForm'
import { createEmployee, getEmployee, updateEmployee } from '../services/employeeService'
import type { Employee } from '../types/employee'

const blankEmployee: Employee = {
  name: '',
  email: '',
  position: '',
  department: '',
  salary: 0,
  hireDate: new Date().toISOString().slice(0, 10),
}

const EmployeeFormPage = () => {
  const params = useParams()
  const navigate = useNavigate()
  const [employee, setEmployee] = useState<Employee>(blankEmployee)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const isEdit = Boolean(params.id)

  useEffect(() => {
    if (!params.id) {
      setEmployee(blankEmployee)
      return
    }

    const loadEmployee = async () => {
      setLoading(true)
      try {
        const data = await getEmployee(params.id)
        setEmployee(data)
      } catch (err) {
        setError('Unable to load employee')
      } finally {
        setLoading(false)
      }
    }

    loadEmployee()
  }, [params.id])

  const handleSubmit = async (formData: Employee) => {
    setLoading(true)
    try {
      if (isEdit && params.id) {
        await updateEmployee(params.id, formData)
      } else {
        await createEmployee(formData)
      }
      navigate('/')
    } catch (err) {
      setError('Unable to save employee')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <div className="card">
        <div className="card-header">
          <h2>{isEdit ? 'Edit' : 'Add'} employee</h2>
        </div>
        {error && <div className="error">{error}</div>}
        {loading ? <p>Loading...</p> : <EmployeeForm initialData={employee} onSubmit={handleSubmit} submitLabel={isEdit ? 'Update' : 'Create'} />}
      </div>
    </div>
  )
}

export default EmployeeFormPage
