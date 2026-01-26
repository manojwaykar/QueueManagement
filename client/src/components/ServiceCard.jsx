import { useEffect, useState } from "react";

const ServiceCard = ({ service, onApply }) => {
  const images =
    service.images?.length > 0
      ? service.images
      : [`https://source.unsplash.com/600x400/?${service.type}`];

  const [index, setIndex] = useState(0);
  const [rating, setRating] = useState(0);
  const [showFullAddress, setShowFullAddress] = useState(false);

  /* AUTO SLIDE */
  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
      {/* IMAGE SLIDER */}
      <div className="relative h-48 overflow-hidden">
        <div
          className="flex h-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`${service.name}-${i}`}
              className="w-full h-full object-cover flex-shrink-0"
            />
          ))}
        </div>

        {images.length > 1 && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-2.5 h-2.5 rounded-full transition ${
                  index === i
                    ? "bg-white scale-110"
                    : "bg-white/50 hover:bg-white"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* CARD CONTENT */}
      <div className="p-5 flex flex-col h-[260px]">
        <div className="flex justify-between items-start">
          <div className="flex-1 pr-2">
            <h3 className="text-lg font-semibold text-gray-800">
              {service.name}
            </h3>

            {/* ADDRESS SECTION */}
            <div
              className={`mt-1 text-sm text-gray-500 leading-snug ${
                showFullAddress
                  ? "max-h-24 overflow-y-auto"
                  : "line-clamp-2"
              }`}
            >
              {service.address}
            </div>

            <button
              onClick={() => setShowFullAddress(!showFullAddress)}
              className="text-xs text-indigo-600 hover:underline mt-1"
            >
              {showFullAddress ? "Show less" : "Read more"}
            </button>

            <p className="text-xs text-gray-400 mt-1">
              Lat: {service.location.coordinates[1]}, 
              Lng: {service.location.coordinates[0]}
            </p>

            <p className="text-sm text-indigo-600 capitalize mt-1">
              {service.type}
            </p>
          </div>

          {/* RATING */}
          <div className="flex gap-1">
            {[1, 2, 3].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                className={`text-2xl transition ${
                  rating >= star
                    ? "text-yellow-400"
                    : "text-gray-300 hover:text-yellow-300"
                }`}
              >
                ★
              </button>
            ))}
          </div>
        </div>

        {/* BUTTON ALWAYS AT BOTTOM */}
        <button
          onClick={onApply}
          className="mt-auto w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition"
        >
          Apply for Token
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;
