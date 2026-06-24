import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import EmployeePage from './pages/EmployeePage'
import EmployeeFormPage from './pages/EmployeeFormPage'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="header">
          <div>
            <h1>Employee Management</h1>
            <p>View, add, and update your employee records.</p>
          </div>
          <Link to="/" className="brand-link">
            Employee dashboard
          </Link>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<EmployeePage />} />
            <Route path="/employees/new" element={<EmployeeFormPage />} />
            <Route path="/employees/:id/edit" element={<EmployeeFormPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
