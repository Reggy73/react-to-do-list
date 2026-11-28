import { useState } from 'react';

function ToDoList(){
    const [newTask, setNewTask] = useState('');
    const [importance, setImportance] = useState('');
    const [task, setTask] = useState([]);

    function handleInputChange(event) {
        setNewTask(event.target.value)
    }

    function addTask(){
        if(newTask.length > 0){
            setTask(t => [...t, {name: newTask, priority: importance}]);
            setNewTask('');
            setImportance('');
        }   
    }

    function deleteTask(index){
        const updatedTasks = task.filter((_, i) => i !== index);

        setTask(updatedTasks);
    }

    function setPriority(value) {
        setImportance(value);
    }

    const taskList = task.map((t, index) => <p key={index}><label><input type='checkbox'/><span>{t.name}</span>&nbsp;&nbsp;<span class={t.priority}>{t.priority}</span></label><span><button>Move up</button><button onClick={() => deleteTask(index)}>Delete</button></span></p>)


    return (
        <>
            <div className='to-do-list-container'>
                <h1>To-do-list</h1>
                <input type='text' id='task-input' value={newTask} onChange={handleInputChange} placeholder='Add a task' />
                <button type='submit' onClick={addTask}>Add task</button>
                <div id="button-container">
                    <button onClick={() => setPriority("Low")}>Low</button>
                    <button onClick={() => setPriority("Medium")}>Medium</button>
                    <button onClick={() => setPriority("High")}>High</button>
                </div>
                <div className='list'>
                    {taskList.length > 0 ? taskList : (<p id="no-task-message">No task added yet</p>)}
                </div>
            </div>
        </>
    )
}

export default ToDoList;