import React from 'react'
import { useState, useEffect } from 'react'
import { getLocalStorage } from '../Utils/LocalStorage'

export const AuthContext = React.createContext([])

const AuthProvider = ({children}) => {

  const [userdata, setUserdata] = useState(null)

  useEffect(() => {
    const {employees, admin} = getLocalStorage()
    setUserdata({employees, admin})
  }, [])
  

  return (
    <>
      <AuthContext.Provider value={userdata}>
        {children}
      </AuthContext.Provider>
    </>
  )
}

export default AuthProvider
