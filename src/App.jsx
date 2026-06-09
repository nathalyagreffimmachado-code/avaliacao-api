import { Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import Home from './pages/Home'
import About from './pages/About'
import './App.css'
import pag1 from './pages/pag1'
import pag2 from './pages/pag2'
import pag3 from './pages/pag3'


function App() {

  return (
    <> 
     <Routes>
      <Route path="/"element={<Home/>} />
      <Route path="/pag1"element={<Pag1/>} />
      <Route path="/pag2"element={<Pag2/>} />
       <Route path="/pag3"element={<Pag3/>} />
        
     </Routes>
      <Footer />
      </>
  )
}

export default App
