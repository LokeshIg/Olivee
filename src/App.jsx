import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './components/Navbar'
import { BrowserRouter, Route,Routes } from 'react-router-dom'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Women from './pages/Women'
import Men from './pages/Men'
import Kids from './pages/Kids'
import Cart from './pages/Cart'



// import './App.css'

function App() {
  
  return (
    <>
     <BrowserRouter>
    
      <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/women' element={<Women/>} />
          <Route path='/women/cart' element={<Cart/>} />
      <Route path='/men' element={<Men/>} />
          <Route path='/men/cart' element={<Cart/>} />
       <Route path='/kids' element={<Kids/>} />
          <Route path='/kids/cart' element={<Cart/>} />
       <Route path='/contact' element={<Contact/>} />
          <Route path='/contact/cart' element={<Cart/>} />
      <Route path='/cart' element={<Cart/>} />
      </Routes>
      
     </BrowserRouter>
    </>
  )
}

export default App
