import { useState } from "react";
import { Link } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdClose } from "react-icons/io";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="bg-[#28a745] rounded-2xl mx-4 my-2 shadow-md relative">
      <div className="flex items-center justify-between px-6 py-3">

        <div className="flex items-center gap-2">
          <img
            width={60}
            src="https://png.pngtree.com/png-clipart/20200710/original/pngtree-medical-health-logo-png-image_4135905.jpg"
            alt="logo"
            className="rounded-full border-2 border-white"
          />
        </div>


        <div className="hidden sm:flex items-center gap-6 text-white font-medium">
          <Link to="/" className="hover:text-gray-200 transition">Home</Link>
          <Link to="/" className="hover:text-gray-200 transition">FAQ</Link>
          <Link to="/" className="hover:text-gray-200 transition">About</Link>
          <Link to="/" className="hover:text-gray-200 transition">Contact</Link>
        </div>

        <div className="hidden sm:block">
          <Link
            to="/"
            className="bg-white text-[#28a745] font-semibold px-4 py-1 rounded-full hover:bg-gray-100 transition"
          >
            Log In
          </Link>
        </div>

        <div className="sm:hidden">
          <button
            onClick={toggleMenu}
            className="text-white text-2xl focus:outline-none cursor-pointer"
          >
            {menuOpen ? <IoMdClose /> : <GiHamburgerMenu />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="sm:hidden absolute top-full left-0 w-full bg-[#28a745] mt-2 rounded-b-2xl shadow-lg z-50">
          <div className="flex flex-col items-center gap-4 py-4 text-white font-medium">
            <Link to="/" onClick={toggleMenu}>Home</Link>
            <Link to="/" onClick={toggleMenu}>About</Link>
            <Link to="/" onClick={toggleMenu}>Contact</Link>
            <Link to="/" onClick={toggleMenu}>Gallery</Link>
            <Link
              to="/"
              onClick={toggleMenu}
              className="bg-white text-[#28a745] px-6 py-1 rounded-full font-semibold hover:bg-gray-100 transition"
            >
              Log In
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;
