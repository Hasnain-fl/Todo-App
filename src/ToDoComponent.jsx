import { useState } from "react";

const ToDoComponent = () => {

    const [tasks, setTasks] = useState([]);

    const [newTask, setNewTask] = useState("");

    function handleInputChange(event) {
        setNewTask(event.target.value);
    }

    function addTask() {
        if (newTask.trim() !== "") {
            setTasks([...tasks, { text: newTask, complete: false }])
            setNewTask("")
        }
    }

    function taskDone(index) {
        const updateTask = tasks.map((task, i) => {
            if (i === index) {
                return { ...task, complete: !task.complete }
            }
            return task
        })
        setTasks(updateTask)
    }

    function deleteTask(index) {
        const newTaskList = tasks.filter((e, i) => i !== index);
        setTasks(newTaskList)
    }

    const handleEnter = (event) => {
        if (event.key === "Enter") {
            addTask();
        }
    }

    return (
        <div style={{ height: "85vh" }} className="container m-5  d-flex flex-column justify-content-center align-items-center">
            <h1 className="text-light">ToDo List</h1>
            <div className="add-task-box m-5">
                <input
                    type="text"
                    placeholder="Enter your task..."
                    value={newTask}
                    onChange={handleInputChange}
                    onKeyDown={handleEnter}
                />
                <button onClick={addTask} className="add-btn">Add Task</button>
            </div>

            <ol className="all-task p-5">
                {tasks.length === 0 && <span style={{
                    display: "block",
                    textAlign: "center",
                    color: "white",
                    fontStyle: "italic",
                    marginTop: "60px",
                }}>No tasks yet! Add something to get started.</span>}

                {tasks.map((tasks, index) => {
                    return (
                        <li key={index}>
                            <span className="d-flex justify-content-between">
                                <span style={{
                                    textDecoration: tasks.complete ? "line-through" : "none",
                                    opacity: tasks.complete ? 0.6 : 1
                                }}>
                                    {tasks.text}
                                </span>
                                <div className="task-option">
                                    <i onClick={() => taskDone(index)} id="done" className="fa-solid fa-check px-4"></i>
                                    <i onClick={() => deleteTask(index)} id="delete" className="fa-solid fa-trash px-4"></i>
                                </div>
                            </span><hr />
                        </li>
                    )

                })}

            </ol>

        </div>
    )
}

export default ToDoComponent;