import React from 'react'
import'./index.css'
import ReactDOM from 'react-dom/client'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Support from './components/Support'
import Platform from './components/Platform'
import Pricing from './components/Pricing'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      <Nav/>
      <Hero/>
      <About/>
      <Support/>
      <Platform/>
      <Pricing/>
      <Footer/>
    </div>
  )
}

export default App
