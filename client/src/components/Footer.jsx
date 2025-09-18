import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#28a745] text-white mt-8 py-6">
      <div className="max-w-6xl mx-auto px-4 flex flex-col items-center gap-4">

        <div className="flex gap-4 text-2xl">
          <a className="hover:text-blue-500 duration-500 transition cursor-pointer">
            <FaFacebook />
          </a>
          <a className="hover:text-pink-500 duration-500 transition cursor-pointer">
            <FaInstagram />
          </a>
          <a className="hover:text-sky-400 duration-500 transition cursor-pointer">
            <FaTwitter />
          </a>
          <a className="hover:text-red-500 duration-500 transition cursor-pointer">
            <FaYoutube />
          </a>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-4 text-sm font-medium">
          <Link to="/" className="hover:text-gray-300 transition">Home</Link>
          <Link to="/news" className="hover:text-gray-300 transition">News</Link>
          <Link to="/about" className="hover:text-gray-300 transition">About</Link>
          <Link to="/donate" className="hover:text-gray-300 transition">Donate Us</Link>
          <Link to="/team" className="hover:text-gray-300 transition">Our Team</Link>
        </div>

        <div className="text-center text-xs text-white">
          <span>@2025 CopyRight | Designed by <span className="text-green-400 font-semibold">Ashish</span></span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
