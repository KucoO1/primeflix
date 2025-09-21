import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
//Paginas
import Filme from './pages/filme/filme'
import Home from './pages/Home'
import Erro from './pages/404'
import Favoritos from './pages/filme/favoritos'

//componentes
import Header from './components/Header'

import './App.css'


function App() {
  

  return (<>
    <ToastContainer autoClose={3000}/>
    <Router>
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/filme/:id' element={<Filme/>}/>
        <Route path='*' element={<Erro/>}/>
        <Route path='/filme/favoritos' element={<Favoritos/>}/>
      </Routes>
    </Router>
    </>
  )
}

export default App
