import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { useEffect } from 'react'

function App() {
  console.log("App rendered");

  const [value, setvalue] = useState(1)


  // // const [multiplybyvalue, setmultiplybyvalue] = useState(1)
  // let multiplybyvalue = value * 5


  // const mutiplybyfive = () => {
  //   // setmultiplybyvalue(value * 5 )
  //   setvalue(value + 1)
  // }


  const mutiplybyfive = () => {
    console.log("logged");

  }



  return (
    <>
      <h1> Main value: {value} </h1>
      <button onClick={mutiplybyfive}>Click to multiply by 5</button>
      {/* <h2>Multiplie value: {multiplybyvalue} </h2> */}
    </>
  )
}

export default App
