import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CardContext } from './CardContext'; // Yo'lni tekshiring
import { Trash2, ArrowLeft, ShoppingBag } from 'lucide-react';

export default function CartPage() {
  const { cart, removeFromCart } = useContext(CardContext);

  // Umumiy narxni hisoblash
  const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);

  if (cart.length === 0) {
    return (
      <>
         <nav className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <span className="text-blue-600 font-black text-xl tracking-tight">🛍 ShopZone</span>
          <Link to="/" className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors">
            ← Bosh sahifaga qaytish
          </Link>
        </div>
      </nav>
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
     
        <div className="bg-white p-10 rounded-3xl shadow-sm text-center max-w-md w-full">
          <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="text-blue-600 w-10 h-10" />
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-2">Savatingiz bo'sh</h2>
          <p className="text-gray-500 mb-8 text-sm leading-relaxed">
            Hali savatga mahsulot qo'shmadingiz. Do'konimizdagi ajoyib mahsulotlarni ko'rib chiqing!
          </p>
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-8 rounded-2xl transition-all active:scale-95 shadow-lg shadow-blue-200"
          >
            <ArrowLeft size={18} /> Haridni boshlash
          </Link>
        </div>
      </div>
      </>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 ">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm mb-12">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <span className="text-blue-600 font-black text-xl tracking-tight">🛍 ShopZone</span>
          <Link to="/" className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors">
            ← Bosh sahifaga qaytish
          </Link>
        </div>
      </nav>
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Sarlavha */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Mening savatim</h1>
            <p className="text-gray-500 text-sm mt-1">Sizda {cart.length} ta mahsulot bor</p>
          </div>
          <Link to="/" className="text-sm font-bold text-blue-600 hover:text-blue-700">
            + Mahsulot qo'shish
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Mahsulotlar ro'yxati */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item, index) => (
              <div 
                key={`${item.id}-${index}`} // Bir xil mahsulot qo'shilsa xato bermasligi uchun
                className="bg-white p-5 rounded-3xl shadow-sm flex items-center gap-5 border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-24 h-24 bg-gray-50 rounded-2xl flex-shrink-0 p-2">
                  <img 
                    src={item.thumbnail || item.images[0]} 
                    alt={item.title} 
                    className="w-full h-full object-contain"
                  />
                </div>
                
                <div className="flex-grow min-w-0">
                  <h3 className="font-bold text-gray-900 truncate pr-4">{item.title}</h3>
                  <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-semibold">{item.category}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-blue-600 font-black text-lg">${item.price}</span>
                  </div>
                </div>

                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-50 hover:bg-red-100 text-red-500 p-3 rounded-2xl transition-colors active:scale-90"
                  title="O'chirish"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>

          {/* To'lov (Checkout) qismi */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-24">
              <h3 className="text-lg font-black text-gray-900 mb-6">Buyurtma xulosasi</h3>
              
              <div className="space-y-4 border-b border-gray-100 pb-6 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 font-medium">Mahsulotlar ({cart.length})</span>
                  <span className="text-gray-900 font-bold">${totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 font-medium">Yetkazib berish</span>
                  <span className="text-green-600 font-bold uppercase text-[10px] tracking-widest bg-green-50 px-2 py-1 rounded">Bepul</span>
                </div>
              </div>

              <div className="flex justify-between items-end mb-8">
                <span className="text-gray-900 font-bold">Jami:</span>
                <span className="text-3xl font-black text-blue-600 leading-none">
                  ${totalAmount.toFixed(2)}
                </span>
              </div>

              <Link to="/Pay">
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-blue-100 active:scale-[0.98] mb-4">
                To'lovga o'tish
              </button>
            
          </Link>
              <p className="text-[10px] text-gray-400 text-center leading-relaxed">
                Tugmani bosish orqali siz xizmat ko'rsatish shartlariga rozilik bildirgan hisoblanasiz.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}