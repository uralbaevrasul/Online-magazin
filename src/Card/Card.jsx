import { Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import StarRating from "./components/StarRating";
import ProductImage from "./components/ProductImage";
import ProductActions from "./components/ProductActions";

function Card({ card }) {
  if (!card || !card.images) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 font-medium">Yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  const discountPrice = (card.price * 0.85).toFixed(2);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <Link to="/" className="hover:text-blue-500 transition-colors">Bosh sahifa</Link>
          <span>/</span>
          <span className="text-gray-700 font-medium truncate max-w-xs">{card.title}</span>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
          <ProductImage image={card.images[0]} title={card.title} />

          {/* Ma'lumotlar */}
          <div className="p-10 flex flex-col justify-between gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-500 bg-blue-50 px-3 py-1 rounded-full">
                {card.category}
              </span>
              <h1 className="text-2xl font-black text-gray-900 mt-4 leading-snug">{card.title}</h1>
              <p className="text-gray-500 text-sm mt-3 leading-relaxed">{card.description}</p>
            </div>

            <StarRating rating={card.rating} />

            <div className="flex items-end gap-3">
              <span className="text-4xl font-black text-blue-600">${discountPrice}</span>
              <span className="text-lg text-gray-400 line-through mb-1">${card.price}</span>
            </div>

            <ProductActions card={card} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;