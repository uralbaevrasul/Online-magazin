import React, { createContext, useState, useContext } from 'react';

// 1. Kontekstni yaratamiz
export const CardContext = createContext();

export const CardProvider = ({ children }) => {
  const [cart, setCart] = useState([]); // Savatdagi mahsulotlar ro'yxati
  const [showToast, setShowToast] = useState(false); // Xabarnoma ko'rinishi
  const [toastMessage, setToastMessage] = useState(""); // Xabarnoma matni

  // --- SAVATGA QO'SHISH FUNKSIYASI ---
  const addToCard = (product) => {
    setCart((prevCart) => [...prevCart, product]);
    
    // Xabarnoma sozlamalari
    setToastMessage(`${product.title} savatga qo'shildi!`);
    setShowToast(true);
    
    // 3 soniyadan keyin xabarnomani yashirish
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  // --- SAVATDAN O'CHIRISH FUNKSIYASI ---
  const removeFromCart = (productId) => {
    // "id" bo'yicha filtrlash (prev orqali eng oxirgi holatni olamiz)
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
    
    setToastMessage("Mahsulot savatdan olindi");
    setShowToast(true);
    
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  return (
    <CardContext.Provider value={{ cart, addToCard, removeFromCart }}>
      {children}

      {/* --- TOAST (XABARNOMA) --- */}
      <div 
        className={`fixed top-10 right-10 z-[100] transform transition-all duration-500 ease-in-out ${
          showToast ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-white border-l-4 border-blue-500 shadow-2xl rounded-xl p-4 flex items-center gap-4 min-w-[280px]">
          <div className="bg-blue-100 p-2 rounded-full">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-bold text-gray-800">{toastMessage}</p>
          </div>
          <button 
            onClick={() => setShowToast(false)}
            className="ml-auto text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>
      </div>
    </CardContext.Provider>
  );
};

// Oson ishlatish uchun Custom Hook (ixtiyoriy)
export const useCart = () => useContext(CardContext);