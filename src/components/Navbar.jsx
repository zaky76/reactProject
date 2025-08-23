import { useState } from "react";
import { FaBars } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { Link } from "react-router-dom";

export const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    }

    return (
        <nav className="bg-green-800 text-white py-4 md:py-6 relative">
            <div className="container mx-auto flex justify-between items-center">
                <h3>
                    React Practice
                </h3>
                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button onClick={toggleMenu}>
                        {
                            isOpen ? <IoClose /> : <FaBars />
                        }
                    </button>
                </div>

                <ul className="hidden md:flex space-x-4 md:space-x-6">
                    <li> <Link >Home</Link> </li>
                    <li> <Link>Products</Link></li>
                    <li> <Link>Blogs</Link></li>
                    <li> <Link>Contact</Link></li>
                    <li> <Link>About</Link> </li>
                </ul>
                <button className="hidden md:block">Login</button>

                {/* Mobile Menu Collapsed */}
                <div className={`md:hidden w-full absolute bg-green-600 top-full left-0 ${isOpen ? 'blcok' : 'hidden'}`}>
                    <ul className="flex flex-col items-center py-4">
                        <li>Home</li>
                        <li>Products</li>
                        <li>Blogs</li>
                        <li>Contact</li>
                        <li>About   </li>
                        <li>
                            <button className="">Login</button>
                        </li>
                    </ul>
                </div>

            </div>
        </nav>
    )
}
