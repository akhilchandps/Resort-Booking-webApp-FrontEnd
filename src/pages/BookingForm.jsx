import { Phone } from 'lucide-react'
import React, { useState } from 'react'
import img8 from "../images/img8.jpg"
import BackButton from '../components/BackButton';
import { useNavigate } from 'react-router-dom';
import { serverURL } from '../services/serverURL';

function BookingForm() {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const [formData, setFormdata] = useState({
        name: "",
        email: "",
        phone: "",
        roomType: "",
        checkIn: "",
        checkOut: "",
        guests: ""
    })

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true)

            const response = await fetch(`${serverURL}/api/bookings`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            })

            const data = await response.json();
            console.log(data);
            if (response.ok) {
                alert(data.message)
                setFormdata({
                    name: "",
                    email: "",
                    phone: "",
                    roomType: "",
                    checkIn: "",
                    checkOut: "",
                    guests: ""
                });
                navigate("/admin")

            } else {
                alert(data.message)
            }

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className='md:min-h-screen flex flex-col items-center justify-center md:bg-cover bg-contain  relative px-4'
            style={{ backgroundImage: `url(${img8})` }}>

            <div className='absolute inset-0 bg-[rgb(0,0,0,0.5)] bg-opacity-50'></div>
            <div className='absolute top-4 left-4 md:left-6 z-20 scale-75 md:scale-100'>
                <BackButton />
            </div>
            <h1 className='relative z-10 text-center font-bold text-2xl md:text-3xl text-white mb-6 mt-16 md:mt-0'>
                Room Booking
            </h1>

            <form className='relative z-10 w-full max-w-md md:max-w-xl flex flex-col gap-4 bg-[#314158] p-6 md:p-8 rounded-lg shadow-xl'
                onSubmit={handleSubmit}>

                <div className='flex flex-col gap-3'>
                    <label htmlFor="name" className='block font-semibold text-white'>Name</label>
                    <input
                        type="text"
                        id="name"
                        placeholder='Full Name'
                        value={formData.name}
                        required
                        onChange={e => setFormdata({ ...formData, name: e.target.value })}
                        className='w-full py-2 px-3 bg-white text-black rounded-md outline-none focus:ring-2 focus:ring-blue-400'
                    />
                </div>

                <div className='flex flex-col gap-3'>
                    <label htmlFor="email" className='block font-semibold text-white'>Email</label>
                    <input
                        type="email"
                        id="email"
                        placeholder='example@email.com'
                        value={formData.email}
                        required
                        onChange={e => setFormdata({ ...formData, email: e.target.value })}
                        className='w-full py-2 px-3 bg-white text-black rounded-md outline-none focus:ring-2 focus:ring-blue-400'
                    />
                </div>

                <div className='flex flex-col gap-3'>
                    <label htmlFor="phone" className='block font-semibold text-white'>Phone Number</label>
                    <input
                        type="tel"
                        id="phone"
                        placeholder='+91 1234567890'
                        value={formData.phone}
                        required
                        onChange={e => setFormdata({ ...formData, phone: e.target.value })}
                        className='w-full py-2 px-3 bg-white text-black rounded-md outline-none focus:ring-2 focus:ring-blue-400'
                    />
                </div>

                <div className='flex flex-col gap-3'>
                    <label htmlFor="roomType" className='block font-semibold text-white'>Room Type</label>
                    <select
                        id="roomType"
                        value={formData.roomType}
                        required
                        onChange={e => setFormdata({ ...formData, roomType: e.target.value })}
                        className='w-full py-2 px-3 bg-white text-black rounded-md outline-none focus:ring-2 focus:ring-blue-400'
                    >
                        <option value="">Select Room Type</option>
                        <option value="Premium">Premium</option>
                        <option value="Delux Room">Delux Room</option>
                        <option value="Single Room">Single Room</option>
                    </select>
                </div>

                <div className='flex flex-col gap-3'>
                    <label htmlFor="checkIn" className='block font-semibold text-white'>Check-In Date</label>
                    <input
                        type="date"
                        id="checkIn"
                        value={formData.checkIn}
                        required
                        onChange={e => setFormdata({ ...formData, checkIn: e.target.value })}
                        className='w-full py-2 px-3 bg-white text-black rounded-md outline-none focus:ring-2 focus:ring-blue-400'
                    />
                </div>

                <div className='flex flex-col gap-3'>
                    <label htmlFor="checkOut" className='block font-semibold text-white'>Check-Out Date</label>
                    <input
                        type="date"
                        id="checkOut"
                        value={formData.checkOut}
                        required
                        onChange={e => setFormdata({ ...formData, checkOut: e.target.value })}
                        className='w-full py-2 px-3 bg-white text-black rounded-md outline-none focus:ring-2 focus:ring-blue-400'
                    />
                </div>

                <div className='flex flex-col gap-3'>
                    <label htmlFor="guests" className='block font-semibold text-white'>Number of Guests</label>
                    <input
                        type="number"
                        id="guests"
                        placeholder='2'
                        min="1"
                        required
                        value={formData.guests}
                        onChange={e => setFormdata({ ...formData, guests: e.target.value })}
                        className='w-full py-2 px-3 bg-white text-black rounded-md outline-none focus:ring-2 focus:ring-blue-400'
                    />
                </div>

                <div className='mt-2'>
                    <button
                        type="submit"
                        disabled={loading}
                        className='w-full py-3 px-2 bg-white text-blue-800 font-bold rounded-md outline-none hover:bg-gray-100'
                    >
                        {loading ? "Booking..." : "Book Now"}
                    </button>
                </div>
            </form>
        </div>
    )
}

export default BookingForm