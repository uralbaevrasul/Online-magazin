import { useState } from "react";
import { useContext } from "react";
import { CardContext } from "../CardContext";

export default function ProductActions({ card }) {
  const { addToCard } = useContext(CardContext);
  const [qty, setQty] = useState(1);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-500 font-medium">Miqdor:</span>
        <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-4 py-2 text-gray-600 hover:bg-gray-100 font-bold">−</button>
          <span className="px-5 py-2 text-sm font-bold border-x border-gray-200">{qty}</span>
          <button onClick={() => setQty((q) => q + 1)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 font-bold">+</button>
        </div>
      </div>

      <button
        onClick={() => addToCard(card)}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-2xl transition-all duration-200 shadow-md active:scale-95"
      >
        🛒 Savatga qo'shish
      </button>

      <button className="w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-bold py-3.5 rounded-2xl transition-all duration-200 active:scale-95">
        ⚡ Hozir sotib olish
      </button>
    </div>
  );
}