import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Game from './pages/Game'
import './App.css'
import { Leaderboard } from './pages/LeaderBoard'
import NotFoundPage from './pages/NotFoundPage'

function App() {

  return (
    <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/game' element={<Game />} />
          <Route path='/leaderboard' element={<Leaderboard />} />
          <Route path="*" element={<NotFoundPage />}/>
    </Routes>
  )
}

export default App
