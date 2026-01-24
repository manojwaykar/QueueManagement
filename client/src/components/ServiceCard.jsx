import { useEffect, useState } from "react";

const ServiceCard = ({ service, onApply }) => {
  const images =
    service.images?.length > 0
      ? service.images
      : [`https://source.unsplash.com/600x400/?${service.type}`];

  const [index, setIndex] = useState(0);
  const [rating, setRating] = useState(0);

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
      <div className="p-5">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">
              {service.name}
            </h3>
            <p className="text-sm text-gray-500">{service.address}</p>
            <p className="text-xs text-gray-400">
              Lat: {service.location.coordinates[1]}, 
              Lng: {service.location.coordinates[0]}
            </p>
            <p className="text-sm text-indigo-600 capitalize">
              {service.type}
            </p>
          </div>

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

        <button
          onClick={onApply}
          className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition"
        >
          Apply for Token
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;
