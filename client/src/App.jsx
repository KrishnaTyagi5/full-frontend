import { useState } from 'react'
import {BrowserRouter,Router,Route} from 'react-router-dom'
import './App.css'

function App() {
  return (
    <BrowserRouter>
    <Router>
      <Route path='/' Component={Login}/>
      <Route path='/register' Component={Registration}/>
      <Route path='/dashboard' Component={Dashboard}/>
    </Router>
    </BrowserRouter>
  )     
  }

export default App
