import { useState } from 'react'
import './App.css'

function App() {
  const [counter, setCounter] = useState(15)

  const addValue = () => {
    setCounter(counter + 1)
    console.log("value added")
  }

  const removeValue = () => {
    setCounter(counter - 1)
    console.log("value removed")
  }

  return (
    <>
      <h1>Chai aur React</h1>

      <h2>Counter value: {counter}</h2>

      <button onClick={addValue}>
        Add value
      </button>

      <br />

      <button onClick={removeValue}>
        Remove value
      </button>
    </>
  )
}

export default App