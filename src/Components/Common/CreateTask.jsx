import React from 'react'
import "./CreateTask.css"

const CreateTask = () => {
    return (
        <div className="create-task">

            <div className="form">
                <div className="task-assign">
                    <h3>Task Title</h3>
                    <input type="text" placeholder='Enter Title' />
                    <h3>Date</h3>
                    <input type="date" />
                    <h3>Assign To</h3>
                    <input type="text" placeholder='Enter Employee Name' />
                    <h3>Category</h3>
                    <input type="text" placeholder='Dev, Design, etc' />
                </div>
                <div className="task-desc">
                    <h3>Description</h3>
                    <textarea id="" cols="30" rows="10" placeholder='Enter Description'></textarea>
                    <button type="submit">Create Task</button>
                </div>
            </div>
        </div>
    )
}

export default CreateTask
