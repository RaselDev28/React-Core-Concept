import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Vite + React</h1>
      <Developer name="Rasel" tech='React'></Developer>
      <Developer name="Rahim" tech='Python'></Developer>
      <Developer name="Ridoy" tech='Java'></Developer>
      <Developer name="Hamim" tech='Laravel'></Developer>
      <Student name="Faruk" Age='20' Sub='Math'></Student>
      <Student name="Fahim" Age='25' Sub='Eng'></Student>
    </>
  )
}
function Developer(arg){
  return(
    <div style={{
      border: "2px solid blue",
      color: 'black',
      borderRadius: '20px',
      marginTop:'10px'
    }}>
      <h3>Developer Name: {arg.name}</h3>
      <p>Technology : {arg.tech}</p>
    </div>
  )
}
function Student({name, Age, Sub}){
  return(
    <div className='style'>
      <h4>Student Name: {name}</h4>
      <p>Student Age: {Age}</p>
      <p>Student Sub: {Sub}</p>
    </div>
  )
}

export default App
