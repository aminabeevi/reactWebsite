
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import About from './pages/About'
import Features from './pages/Features'
import History from './pages/History'
import Advantages from './pages/Advantages'
import Header from './components/Header'
import Footer from './components/Footer'

function App() {
 
  return (
    <>
    <Header/>
     <Routes>
      <Route  path="/" element={<Home/>}/>
      <Route  path="/about" element={<About/>}/>
      <Route  path="/features" element={<Features/>}/>
      <Route  path="/history" element={<History/>}/>
      <Route  path="/advantages" element={<Advantages/>}/>
     </Routes>
     <Footer/>
    </>
  )
}

export default App
