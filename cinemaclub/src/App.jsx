import { useState } from 'react'
import Header from './components/Header'
import MovieList from './components/MovieList'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
      <main>
      <Header />
      <MovieList />
      <Footer/>
    </main>
  )
}

export default App
