import axios from 'axios'
import type { Employee } from '../types/employee'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
})

export const getEmployees = async () => {
  const response = await api.get<Employee[]>('/employees')
  return response.data
}

export const getEmployee = async (id: string) => {
  const response = await api.get<Employee>(`/employees/${id}`)
  return response.data
}

export const createEmployee = async (employee: Employee) => {
  const response = await api.post<Employee>('/employees', employee)
  return response.data
}

export const updateEmployee = async (id: string, employee: Employee) => {
  const response = await api.put<Employee>(`/employees/${id}`, employee)
  return response.data
}

export const deleteEmployee = async (id: string) => {
  await api.delete(`/employees/${id}`)
}
