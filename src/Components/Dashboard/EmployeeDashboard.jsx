import React from 'react'
import Header from '../Common/Header'
import Cards from '../Common/Cards'
import TaskList from '../Common/TaskList'
import './EmployeeDashboard.css'

const EmployeeDashboard = () => {
  return (
    <div>
      <Header userName="Ansh" />
      <Cards />
      <TaskList />
    </div>
  )
}

export default EmployeeDashboard
