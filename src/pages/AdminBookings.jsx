import React, { useEffect, useState } from 'react'
import img9 from "../images/img9.jpg"
import BackButton from '../components/BackButton';
import { serverURL } from '../services/serverURL';

function AdminBookings() {

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);



  const getBooking = async () => {
    setLoading(false)
    try {
      const response = await fetch(`${serverURL}/api/bookings`)

      const data = await response.json();
      setBookings(data)

    } catch (error) {
      console.error(err);
    }finally{
      setLoading(false)
    }



  }

  useEffect(() => {
    getBooking()
  }, [])


  return (
    <div className='pt-24 md:px-14 min-h-screen relative bg-cover bg-no-repeat' style={{backgroundImage:`url(${img9})`}}>

<div className='absolute top-4 left-4 md:left-6 z-20 scale-75 md:scale-100'>
    <BackButton/>
</div>
      <div>
        <h1 className='text-center font-bold text-2xl md:text-4xl py-6 text-white '>All Bookings</h1>
      </div>

      {loading ? (
        <div className="text-center py-8">
          <p className="text-gray-600">Loading bookings...</p>
        </div>
      ) : (
        <>
          <div className="block md:hidden space-y-4 max-h-[600px] px-8 overflow-y-auto">
            {bookings.map(b => (
              <div key={b._id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-bold text-lg text-gray-800">{b.name}</h4>
                  <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                    {b.roomType}
                  </span>
                </div>
                
                <div className="space-y-2 text-sm">
                  <p className="text-gray-600">
                    <span className="font-semibold">Email:</span> {b.email}
                  </p>
                  <p className="text-gray-600">
                    <span className="font-semibold">Phone:</span> {b.phone}
                  </p>
                  <p className="text-gray-600">
                    <span className="font-semibold">Guests:</span> 
                    <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                      {b.guests}
                    </span>
                  </p>
                  
                  <div className="flex justify-between pt-2 border-t mt-3">
                    <div>
                      <p className="text-xs text-gray-500">Check-in</p>
                      <p className="font-semibold text-green-600">
                        {new Date(b.checkIn).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Check-out</p>
                      <p className="font-semibold text-red-600">
                        {new Date(b.checkOut).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
              <div className='hidden md:block max-h-[700px]  overflow-x-auto overflow-y-auto m-5'>
   
        <table className='border border-gray-200 md:min-w-full bg-white'>
          <thead className='bg-gray-300 sticky top-0'>
            <tr>
              <th className='font-semibold text-gray-700 uppercase border px-3 py-2'>Guest Name</th>
              <th className='font-semibold text-gray-700 uppercase border px-3 py-2'>Contact</th>
              <th className='font-semibold text-gray-700 uppercase border px-3 py-2'>Room Type</th>
              <th className='font-semibold text-gray-700 uppercase border px-3 py-2 '>Guests</th>
              <th className='font-semibold text-gray-700 uppercase border px-3 py-2'>Checki-In</th>
              <th className='font-semibold text-gray-700 uppercase border px-3 py-2'>Checki-Out</th>
            </tr>
          </thead>

          <tbody className='divide-y divide-gray-200'>
            {
              bookings.length > 0 ? bookings.map((booking, index) => (
                <tr key={index} className=''>
                  <td className='px-3 py-2 border'>{booking.name}</td>
                  <td className='px-3 py-2 border' >
                    <p>{booking.email}</p>
                    <p>{booking.phone}</p>
                  </td>
                  <td className='px-3 py-2 border'><span className='px-2 py-1 bg-purple-100 text-purple-700 rounded-full  text-xs font-medium'>{booking.roomType}</span></td>
                  <td className='px-3 py-2 border'>{booking.guests}</td>
                  <td className='px-3 py-2 text-green-500 border  border-black'> {new Date(booking.checkIn).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}</td>
                  <td className='px-3 py-2 text-red-500 border border-black'> {new Date(booking.checkIn).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}</td>
                </tr>
              )) : "No Bookings Yet"
            }
          </tbody>
        </table>

      </div>
        </>

      )}




    </div>

  )
}


export default AdminBookings
