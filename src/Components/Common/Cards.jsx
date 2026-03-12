import React from 'react'
import "./cards.css"

const Cards = () => {
  return (
    <>
      <div className="cards">
        <div className="card">
          <h3>4</h3>
          <span>Total Task</span>
        </div>
        <div className="card">
          <h3>2</h3>
          <span>New Task</span>
        </div>
        <div className="card">
          <h3>3</h3>
          <span>Pending Task</span>
        </div>
        <div className="card">
          <h3>1</h3>
          <span>Completed Task</span>
        </div>
      </div>
    </>
  )
}

export default Cards
