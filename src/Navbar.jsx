import React from 'react';
import { ShoppingCart, Heart, User, Search } from 'lucide-react'; // Ikonkalar uchun lucide-react kutubxonasi
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <header className="w-full">
      {/* Asosiy ko'k qism */}
      <div className="bg-[#1B6392] py-4 px-6 md:px-12 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <div className="w-6 h-6 border-4 border-[#1B6392] rounded-full"></div>
          </div>
          <span className="text-white text-2xl font-bold tracking-wider">CLICON</span>
        </div>

        {/* Qidiruv tizimi (Markazda) */}
        <div className="hidden md:flex flex-1 max-w-2xl mx-10">
          <div className="relative w-full">
            <input 
              type="text" 
              placeholder="Search for anything..." 
              className="w-full py-2.5 px-4 pr-10 rounded-sm focus:outline-none bg-white text-sm text-gray-700"
            />
            <Search className="absolute right-3 top-2.5 text-gray-500 w-5 h-5 cursor-pointer" />
          </div>
        </div>

        {/* O'ng tarafdagi ikonkalari */}
        <div className="flex items-center gap-6 text-white">
          <div className="relative cursor-pointer">
            <Link to={"/Savat"}><ShoppingCart className="w-7 h-7" /></Link>
            {/* <span className="absolute -top-1 -right-1 bg-white text-[#1B6392] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              
            </span> */}
          </div>
          <Heart className="w-7 h-7 cursor-pointer hidden sm:block" />
          <User className="w-7 h-7 cursor-pointer" />
        </div>
      </div>

      {/* Agar rasmda pastki oq chiziq (breadcrumb yoki menu) bo'lsa, shu yerga qo'shiladi */}
    </header>
  );
};

export default Navbar;