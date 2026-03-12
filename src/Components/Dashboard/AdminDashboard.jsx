import React from 'react'
import CreateTask from '../Common/CreateTask'
import AllTask from '../Common/AllTask'
import Header from '../Common/Header'

const AdminDashboard = () => {
  return (
    <>
      <Header userName="Admin" />
      <CreateTask />
      <AllTask />
    </>
  )
}

export default AdminDashboard
