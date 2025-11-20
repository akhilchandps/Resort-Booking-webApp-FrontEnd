import React from "react";
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

function Footer() {
    return (
        <footer className="bg-black text-white py-10 mt-10 px-18 ">
            <div className="row grid md:grid-cols-3 gap-16">
                <div className="flex flex-col items-center">
                    <h2 className="text-xl font-bold mb-3">Mantra It Solutions</h2>
                    <p className="text-gray-300">
                        Experience luxury & nature together. Book your perfect vacation.
                    </p>
                </div>
                <div className="flex flex-col items-center">
                    <h3 className="text-lg font-semibold mb-3">Contact Us</h3>
                    <ul className="space-y-2 text-gray-300">
                        <li className="flex items-center gap-2">
                            <MapPin size={18} /> Kerala, India
                        </li>
                        <li className="flex items-center gap-2">
                            <Phone size={18} />+91 62821 13506
                        </li>
                        <li className="flex items-center gap-2">
                            <Mail size={18} /> info@mantraitsolutions.in
                        </li>
                    </ul>
                </div>
                <div className="flex flex-col items-center">
                    <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
                    <div className="flex gap-5">
                        <a href="#" className="hover:text-blue-400">
                            <Facebook size={24} />
                        </a>
                        <a href="#" className="hover:text-pink-400">
                            <Instagram size={24} />
                        </a>
                        <a href="#" className="hover:text-blue-300">
                            <Twitter size={24} />
                        </a>
                    </div>
                </div>
            </div>
            <p className="text-center text-gray-500 mt-8 text-sm">
                © {new Date().getFullYear()} Paradise Resort. All rights reserved.
            </p>
        </footer>
    );
}

export default Footer;
