import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='main-container'> 
        <h1 className='Heading'>Rakshitha</h1>

        <section className='About-me'>
          <h2>About me</h2>
          <p>I am rakshitha.I am currently pursuing my B.Tech in Computer Science Engineering.I am completed my 1st year.</p>
        </section>

        <section className='skills'>
          <h2>Skills</h2>
          <p>I am intersted to solve real-world problems.</p>
        </section>

        <section className='excited-thing'>
          <h2>Excited About</h2>
          <p>I am excited to build a full stack application</p>
        </section>
      </div>
    </>
  )
}

export default App
