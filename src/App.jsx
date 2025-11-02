import React, { useState } from 'react'
const App = () => {
  const submitHandler = (e) => {
    e.preventDefault();
    const copytask = [...info];
    copytask.push({ title, task });
    setInfo(copytask);
    setTitle('');
    setTask('');
  }

  const deletenotes = (id) => {
    const copytask = [...info];
    copytask.splice(id, 1);
    setInfo(copytask);
  }
  const [title, setTitle] = useState('');
  const [task, setTask] = useState('');
  const [info, setInfo] = useState([]);

  return (
    <div>
      <form className='m-10 flex flex-col justify-between items-center gap-10' onSubmit={(e) => { submitHandler(e) }}>
        <input
          type="text"
          placeholder='Enter your title'
          className='bg-blue-200 p-5 w-2/3'
          value={title}
          onChange={(e) => { setTitle(e.target.value) }}
        />
        <textarea
          placeholder='Enter your task'
          className='p-5 border-2 w-2/3 flex'
          value={task}
          onChange={(e) => { setTask(e.target.value) }}
        ></textarea>
        <button
          className='p-5 border-2 w-2/3 active:bg-yellow-200'>ADD</button>
      </form>
      <h1 className='text-lg font-bold flex justify-center items-center'>Your Notes</h1>
      <div className='m-10 flex flex-wrap bg-purple-400 justify-center'>
        {info.map(function (e, id) {
          return <div key={id} className='h-40 w-40 bg-red-100 flex justify-center m-5 flex flex-col gap-5 text-lg p-2 overflow-auto'>
            <div>
              <p><u>Title</u>:{e.title}</p>
              <p><u>Task</u>:{e.task}</p></div>
            <button className='text-xs bg-red-300 p-1 font-bold m-5 cursor-pointer active:scale-95' onClick={() => { deletenotes(id) }}>Delete</button>
          </div>
        })}
      </div>
    </div>
  )
}

export default App
