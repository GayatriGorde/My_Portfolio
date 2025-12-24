import { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import NavBar from './components/NavBar.jsx'
import About from './pages/About.jsx'
import Projects from "./pages/Projects.jsx";
import Contact from "./pages/Contact.jsx"



function App() {
  
  return (
   <div>
    <NavBar/>
   
  
    <Routes>
      <Route path='/' element={< Home/>}/>
      <Route path='/About' element={< About/>}/>
      <Route path='/Projects' element={< Projects/>}/> 
      <Route path='/Contact' element={< Contact/>}/> 
     
     
    </Routes>
   </div>
  )
}

export default App;
