const MovieCard = ({ poster, title, year, rating }) => {
  return (
    <div className="w-64 bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition-transform">
      <img
        src={poster}
        alt={title}
        className="w-full h-80 object-cover"
      />

      <div className="p-4">
        <h2 className="text-lg font-semibold truncate">{title}</h2>
        <div className="flex justify-between mt-2 text-sm text-gray-600">
          <span>📅 {year}</span>
          <span className="bg-yellow-400 px-2 rounded">
            ⭐ {rating}
          </span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
