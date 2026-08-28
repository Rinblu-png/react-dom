import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePages from './pages/HomePages'
import InformationPages from './pages/InformationPages'
import AboutPages from './pages/AboutPages'
import GamePlay from './pages/GamePlay'
import NotFound from './pages/NotFound'
import Navbar from './components/Navbar'
import BookListPage from './pages/BookListPage'

const App = () => {
  return (
    <div>
      <Router>
        <Navbar />
        <Routes>
          <Route path='/' element={<HomePages />} />
          <Route path='/infor' element={<InformationPages />} />
          <Route path='/about' element={<AboutPages />} />
          <Route path='/books' element={<BookListPage />} />
          <Route path='/game' element={<GamePlay />} />
          <Route path='/gameplay' element={<GamePlay />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App