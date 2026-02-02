import { useState } from 'react'
import './App.css'
import Todo from './components/Todo.jsx';
import Counter from './components/Counter.jsx';
import UserData from './components/UserData.jsx';

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
    <Counter />
    <Todo />
    <UserData />
    </>
  )
}

export default App
