import React, { useState } from 'react'

const App = () => {

  
const [num, setNum] = useState('30');
const [username,setUsername] = useState('sakshi')
const [users, setUsers] = useState([10,20,30])

function changeNum () {
  setNum(50)
  setUsername('rishabh')
  setUsers(['SAKSHI,RISHABH,RAJDEEP'])
}
  return (
    <div>
      <h1>value of num is {num } <br /> {users} <br /> value of user is {username}</h1>
      <button onClick={changeNum}>click</button>
    </div>
  )
}

export default App