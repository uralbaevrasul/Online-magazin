import React, { useEffect, useState } from 'react';
import { Search as SearchIcon, Star } from 'lucide-react'; 
import { Link } from 'react-router-dom';

export default function CliconApp() {
  const [data, setData] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); 
  const [sortBy, setSortBy] = useState(""); 


  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(json => {
        setData(json.products);
      })
      .catch(err => console.error("Ma'lumot yuklashda xatolik:", err));
  }, []);


  const finalProducts = data
    .filter((p) => 
      p.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "cheap") return a.price - b.price;
      if (sortBy === "expensive") return b.price - a.price;
      if (sortBy === "newest") return b.id - a.id;
      return 0; 
    });

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <main className="max-w-7xl mx-auto px-4 py-8">
        

        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 border-b pb-4">
          
         
          <div className="relative w-full md:w-72">
            <input 
              type="text" 
              placeholder="Search for anything..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)} 
              className="w-full border border-gray-200 px-3 py-2 text-sm rounded outline-none focus:border-[#1B6392]"
            />
            <SearchIcon className="absolute right-3 top-2.5 w-4 h-4 text-gray-400" />
          </div>
          
  
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-400">Sort by:</span>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-200 rounded px-3 py-2 text-sm outline-none cursor-pointer bg-white"
            >
              <option value="">Asosiy</option>
              <option value="cheap">Eng arzonlari bo‘yicha</option>
              <option value="expensive">Eng qimmatlari bo‘yicha</option>
              <option value="newest">Yangilari</option>
            </select>
          </div>
        </div>

     
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-6">
          {finalProducts.map((p) => (
            <Link to={`/Mahsulot/${p.id}`} key={p.id}>
              <div className="border border-gray-100 p-4 relative hover:shadow-xl transition-all h-full duration-300 group flex flex-col bg-white">
                
               
                {p.discountPercentage > 0 && (
                  <div className="absolute top-0 left-0 bg-yellow-400 text-[11px] font-bold px-2 py-1 z-10">
                    -{Math.round(p.discountPercentage)}%
                  </div>
                )}

                <div className="h-48 w-full flex items-center justify-center mb-4 p-2 bg-gray-50/50 rounded-sm overflow-hidden">
                  <img 
                    src={p.thumbnail} 
                    alt={p.title} 
                    className="max-h-full object-contain group-hover:scale-110 transition-transform duration-300" 
                  />
                </div>

             
                <div className="flex items-center gap-1 mb-2">
                  <div className="flex text-orange-400">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={14} 
                        fill={i < Math.round(p.rating) ? "currentColor" : "none"} 
                      />
                    ))}
                  </div>
                  <span className="text-gray-400 text-[12px]">({p.rating})</span>
                </div>

                <h3 className="text-sm text-gray-800 line-clamp-2 mb-3 h-10 overflow-hidden leading-tight font-medium">
                  {p.title}
                </h3>

               
                <div className="mt-auto flex items-center gap-2">
                  <span className="text-[#2DA5F3] font-bold text-lg">${p.price}</span>
                  {p.discountPercentage > 0 && (
                    <span className="text-gray-400 line-through text-sm">
                      ${(p.price + (p.price * p.discountPercentage / 100)).toFixed(2)}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {finalProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">"${searchTerm}" bo'yicha mahsulot topilmadi.</p>
          </div>
        )}
      </main>
    </div>
  );
}