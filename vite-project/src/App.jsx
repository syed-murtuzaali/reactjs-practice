import ABout from '../components/About'
import Contact from '../components/Contact'
import Home from '../components/Home'
import Feedbacks from '../components/Feedbacks'
import Login from '../components/Login'
import { BrowserRouter, Route, Routes } from 'react-router-dom'


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about-us' element={<ABout />} />
        <Route path='/contact-us' element={<Contact />} />
        <Route path='/feedbacks' element={<Feedbacks />} />
        <Route path='/login' element={<Login />} />
        <Route path='/*' element={<h1>404 Not Found!</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
