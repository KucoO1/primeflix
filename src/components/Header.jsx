import { Link } from "react-router-dom"

export default function Header() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 
    bg-gradient-to-r from-black via-gray-900 to-black 
    text-white sticky top-0 z-50 border-b-2 border-red-600 shadow-lg">
      
      {/* Logo */}
      <Link 
        to="/" 
        className="text-2xl font-extrabold text-red-600 hover:text-red-500 transition"
      >
        PrimFlix
      </Link>

      {/* Links */}
      <div className="flex space-x-8 text-lg">
        <Link 
          to="/" 
          className="hover:text-red-600 transition-colors duration-200"
        >
          Home
        </Link>
        <Link 
          to="/filme/favoritos" 
          className="hover:text-red-600 transition-colors duration-200"
        >
          Favoritos
        </Link>
      </div>
    </nav>
  )
}
