import { useEffect, useState } from "react";
import api from "../services/api";
import socket from "../services/socket";

const statusColors = {
  requested: "bg-yellow-100 text-yellow-800",
  accepted: "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800",
};

const MyTokens = () => {
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTokens = async () => {
    try {
      const res = await api.get("/tokens/my");
      setTokens(res.data);
    } catch (err) {
      console.error("Failed to fetch tokens");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTokens();

    socket.on("tokenUpdated", fetchTokens);

    return () => {
      socket.off("tokenUpdated", fetchTokens);
    };
  }, []);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        My Tokens
      </h2>

      {loading && (
        <p className="text-gray-500">Loading tokens...</p>
      )}

      {!loading && tokens.length === 0 && (
        <p className="text-gray-500">
          You haven’t requested any tokens yet.
        </p>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tokens.map((t) => (
          <div
            key={t._id}
            className="bg-white rounded-xl shadow-md border p-5 hover:shadow-lg transition"
          >

            <h3 className="text-lg font-semibold text-gray-800">
              {t.serviceId?.name}
            </h3>

            <p className="text-sm text-gray-500 mb-3">
              {t.serviceId?.location}
            </p>

            <p className="text-gray-700">
              <span className="font-medium">Token No:</span>{" "}
              {t.tokenNumber}
            </p>

            <p className="text-gray-700">
              <span className="font-medium">ETA:</span>{" "}
              {t.expectedTime} mins
            </p>

            <div className="mt-4">
              <span
                className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                  statusColors[t.status] ||
                  "bg-gray-100 text-gray-800"
                }`}
              >
                {t.status.toUpperCase()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyTokens;
