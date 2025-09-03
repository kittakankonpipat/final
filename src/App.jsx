import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import 'bootstrap-icons/font/bootstrap-icons.css'
import Home from './pages/Home'
import Script from './pages/Script'
import About from './pages/Rules'
import NotFound from './pages/NotFound';
import CardDetail from './pages/CardDetail'
import Discord from './pages/Discord'
import ScriptDetail from './pages/ScriptDetail'

const App = () => {
  return (
    <>
      <Router>
        <div className='flex flex-col min-h-screen'>
          <Header />

          <Routes>
            <Route path='/' element={<Home />} />
            <Route path="/scripts" element={<Script />} />
            <Route path="/scripts/:id" element={<ScriptDetail />} />
            <Route path='/about' element={<About/>} />
            <Route path='/Discord' element={<Discord/>} />
            <Route path='/card_detail/:id' element={<CardDetail/>} />
            <Route path='*' element={<NotFound/>} />
          </Routes>
        </div>
      </Router>
    </>
  )
}

export default App