import { Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import BookingForm from './pages/BookingForm';
import AdminBookings from './pages/AdminBookings';

function App() {

  return (
    <>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/booking' element={<BookingForm/>}/>
      <Route path='/admin' element={<AdminBookings/>}/>

     </Routes>
    </>
  )
}

export default App
