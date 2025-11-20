import React from 'react'
import img from "../images/img.jpg"
import { Link } from 'react-router-dom'
function Hero() {
  return (
    <div>
      <div className='flex flex-col items-center justify-center gap-5 h-[600px] bg-cover bg-center' style={{backgroundImage:`url(${img})`}}>
       <h1 className='font-bold text-white md:text-5xl text-4xl  '  style={{ textShadow: '2px 2px 4px black' }}>Mantra It Solutions</h1>
       <p className=' text-2xl md:text-3xl font-bold  italic text-white '>Relax. Refresh. Reconnect</p>
       <Link to={"/booking"}><button className='bg-black text-white p-3 rounded-md cursor-pointer font-semibold'>Book Now</button></Link>
      </div>
    </div>
  )
}

export default Hero
 