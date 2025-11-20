import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react';


function Header() {
    const [open, setOpen] = useState(false);

    return (
        <div>
            <nav className="bg-[#314158] text-white p-4 shadow-md">
                <div className="max-w-6xl mx-auto flex justify-between items-center">
                    <h1 className="text-xl font-bold">Resort Booking</h1>

                    <div className="hidden md:flex gap-6 items-center">
                        <Link to="/" className="hover:text-gray-200">Home</Link>
                        <Link to="/booking" className="hover:text-gray-200">Book Now</Link>
                        <Link to="/admin" className="hover:text-gray-200">All Bookings</Link>
                    </div>

                    <button
                        className="md:hidden"
                        onClick={() => setOpen(!open)}
                    >
                        {open ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
                {open && (
                    <div className="md:hidden mt-3 flex flex-col gap-4 px-2 pb-4 text-center">
                        <Link
                            to="/"
                            onClick={() => setOpen(false)}
                            className="hover:text-gray-200"
                        >
                            Home
                        </Link>

                        <Link
                            to="/booking"
                            onClick={() => setOpen(false)}
                            className="hover:text-gray-200"
                        >
                            Book Now
                        </Link>

                        <Link
                            to="/admin"
                            onClick={() => setOpen(false)}
                            className="hover:text-gray-200"
                        >
                            All booking
                        </Link>
                    </div>
                )}
            </nav>
        </div>
    )
}

export default Header
