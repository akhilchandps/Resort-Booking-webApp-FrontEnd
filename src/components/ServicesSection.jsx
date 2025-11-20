import React from 'react'
import { Hotel } from 'lucide-react';
import { Airplay } from 'lucide-react';
import { Sprout } from 'lucide-react';

function ServicesSection() {
    return (
        <div>
            <section>
                <h1 className='text-4xl text-center font-bold my-4 text-[#314158]'>Our Services</h1>

                <div className="row max-w-6xl mx-auto grid-cols-1 md:grid-cols-3 grid p-3 text-[#314158]">
                    <div className="col text-center rounded-xl shadow p-8 flex flex-col items-center gap-5 hover:shadow-gray-700 transition ">
                        <Hotel className='size-14'/>
                        <h1 className='font-bold text-3xl'>Accomadation</h1>
                        <p className="text-gray-600 text-center mt-2">
                            Luxury rooms with scenic views, premium bedding, and complete comfort.
                        </p>                    </div>
                    <div className="col text-center rounded-xl shadow p-8 flex flex-col items-center gap-5  hover:shadow-gray-700 transition">
                        <Airplay className='size-14'/>
                        <h1 className='font-bold text-3xl'>Adventure Activities</h1>
                        <p className="text-gray-600 text-center mt-2">
                            Trekking, boating, camping, and a range of exciting outdoor adventures.
                        </p>                    </div>
                    <div className="col text-center rounded-xl shadow p-8 flex flex-col items-center gap-5  hover:shadow-gray-700 transition">
                        <Sprout className='size-14'/>
                        <h1 className='font-bold text-3xl'>Wellness & Spa</h1>
                        <p className="text-gray-600 text-center mt-2">
                            Rejuvenating spa therapies and relaxing wellness experiences.
                        </p>                    </div>
                </div>
            </section>

        </div>
    )
}

export default ServicesSection
