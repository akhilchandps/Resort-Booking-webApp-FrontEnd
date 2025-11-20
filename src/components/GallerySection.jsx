import React from "react";
import img1 from "../images/img1.jpg"
import img2 from "../images/img2.jpg"
import img3 from "../images/img3.jpg"
import img5 from "../images/img5.jpg"
import img6 from "../images/img6.jpg"
import img7 from "../images/img7.jpg"

function GallerySection() {


  return (
    <section id="gallery" className="py-16 bg-white">
        <h1 className="text-4xl font-bold text-center my-8 text-[#314158]">Gallery</h1>
    <div className="row grid  grid-cols-1 md:grid-cols-3 gap-5  max-w-96 md:px-0 px-8  md:max-w-7xl mx-auto ">
            <img src={img1} alt="" className="rounded-3xl object-cover md:h-96 w-full hover:scale-105 transition ease-out duration-300" />
            <img src={img2} alt="" className="rounded-3xl object-cover md:h-96 w-full hover:scale-105 transition ease-out duration-300" />
            <img src={img3} alt="" className="rounded-3xl object-cover md:h-96  w-full hover:scale-105 transition ease-out duration-300" />

            <img src={img5} alt="" className="rounded-3xl object-cover md:h-96 w-full hover:scale-105 transition ease-out duration-300" />
            <img src={img6} alt="" className="rounded-3xl object-cover md:h-96 w-full  hover:scale-105 transition ease-out duration-300" />
            <img src={img7} alt="" className="rounded-3xl object-cover md:h-96  w-full hover:scale-105 transition ease-out duration-300" />
    </div>
    </section>
  );
}
 
export default GallerySection;
