import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Game from './pages/Game'
import './App.css'
import { Leaderboard } from './pages/LeaderBoard'

function App() {

  return (
    <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/game' element={<Game />} />
          <Route path='/leaderboard' element={<Leaderboard />} />
    </Routes>
  )
}

export default App
