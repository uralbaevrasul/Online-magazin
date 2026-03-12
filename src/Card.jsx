import { Link } from "react-router-dom";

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

      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <span className="text-blue-600 font-black text-xl tracking-tight">🛍 ShopZone</span>
          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors"
          >
            ← Bosh sahifaga qaytish
          </Link>
        </div>
      </nav>

      {/* Main content */}
      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <Link to="/" className="hover:text-blue-500 transition-colors">Bosh sahifa</Link>
          <span>/</span>
          <span className="text-gray-700 font-medium truncate max-w-xs">{card.title}</span>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

          {/* Left — Image */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-12 relative">
            {/* NEW badge */}
            <div className="absolute top-5 left-5 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
              NEW
            </div>
            {/* Discount badge */}
            <div className="absolute top-5 right-5 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
              -15%
            </div>

            <img
              src={card.images[0]}
              alt={card.title}
              className="h-72 w-full object-contain drop-shadow-lg hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Right — Info */}
          <div className="p-10 flex flex-col justify-between gap-6">

            {/* Category + Title */}
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-500 bg-blue-50 px-3 py-1 rounded-full">
                {card.category}
              </span>
              <h1 className="text-2xl font-black text-gray-900 mt-4 leading-snug">
                {card.title}
              </h1>
              <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                {card.description}
              </p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map(i => (
                  <svg
                    key={i}
                    className={`w-4 h-4 ${i <= Math.round(card.rating) ? "text-yellow-400" : "text-gray-200"}`}
                    fill="currentColor" viewBox="0 0 24 24"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>
              <span className="text-sm font-semibold text-gray-700">{card.rating}</span>
              <span className="text-sm text-gray-400">(248 ta sharh)</span>
            </div>

            {/* Price */}
            <div className="flex items-end gap-3">
              <span className="text-4xl font-black text-blue-600">${discountPrice}</span>
              <span className="text-lg text-gray-400 line-through mb-1">${card.price}</span>
              <span className="text-sm font-bold text-red-500 mb-1">Tejash: ${(card.price - discountPrice).toFixed(2)}</span>
            </div>

            {/* Stock info */}
            <div className="flex items-center gap-2 text-sm text-green-600 font-semibold">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              Mavjud — bugun yetkazib beriladi
            </div>

            {/* Quantity + Buttons */}
            <div className="flex flex-col gap-3">
              {/* Quantity selector */}
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-500 font-medium">Miqdor:</span>
                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                  <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 font-bold transition-colors">−</button>
                  <span className="px-5 py-2 text-sm font-bold border-x border-gray-200">1</span>
                  <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 font-bold transition-colors">+</button>
                </div>
              </div>

              {/* Action buttons */}
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-2xl transition-all duration-200 shadow-md hover:shadow-blue-200 hover:shadow-lg active:scale-95">
                🛒 Savatga qo'shish
              </button>
              <button className="w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-bold py-3.5 rounded-2xl transition-all duration-200 active:scale-95">
                ⚡ Hozir sotib olish
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-gray-100">
              {[
                { icon: "🚚", label: "Bepul yetkazish" },
                { icon: "↩️", label: "30 kun qaytarish" },
                { icon: "🔒", label: "Xavfsiz to'lov" },
              ].map((b, i) => (
                <div key={i} className="flex flex-col items-center gap-1 text-center">
                  <span className="text-lg">{b.icon}</span>
                  <span className="text-xs text-gray-400 font-medium">{b.label}</span>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Card;