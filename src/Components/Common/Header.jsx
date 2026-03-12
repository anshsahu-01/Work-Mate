import React from 'react'
import "./header.css"

const Header = ({ userName }) => {
  return (
    <>
      <div className="header">
        <div className="welcome">
          <h2 className='line1'>Hello</h2>
          <h2 className='line2'>{userName} 👋</h2>
        </div>
        <button>Log Out</button>
      </div>
    </>
  )
}

export default Header
