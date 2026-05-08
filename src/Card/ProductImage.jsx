export default function ProductImage({ image, title }) {
    return (
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-12 relative">
        <div className="absolute top-5 left-5 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">NEW</div>
        <div className="absolute top-5 right-5 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow">-15%</div>
        <img
          src={image}
          alt={title}
          className="h-72 w-full object-contain drop-shadow-lg hover:scale-105 transition-transform duration-300"
        />
      </div>
    );
  }