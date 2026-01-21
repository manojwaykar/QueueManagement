import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import socket from "../services/socket";

const AdminTokens = () => {
  const { user } = useAuth();
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hiddenTokens, setHiddenTokens] = useState([]);

  const refresh = async () => {
    try {
      setLoading(true);

      let res;
      if (user.role === "superAdmin") {
        res = await api.get("/tokens/all");
      } else {
        res = await api.get(`/tokens/service/${user.serviceId}`);
      }

      setTokens(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    if (!user?.serviceId) return;

    refresh();
    socket.on("tokenUpdated", refresh);

    return () => {
      socket.off("tokenUpdated", refresh);
    };
  }, [user?.serviceId]);

  const accept = async (id) => {
    await api.put(`/tokens/${id}/accept`);
    refresh(); 
  };

  const complete = async (id) => {
    await api.put(`/tokens/${id}/complete`);
    refresh(); 
  };

  if (!user?.serviceId) {
    return (
      <p className="p-6 text-red-600">
        No service assigned to this admin
      </p>
    );
  }

  const hideToken = (id) => {
    setHiddenTokens((prev) => [...prev, id]);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">
        Service Admin Dashboard
      </h2>

      {loading && <p>Loading tokens...</p>}

      {!loading && tokens.length === 0 && (
        <p>No tokens yet</p>
      )}

      {tokens
          .filter((t) => !hiddenTokens.includes(t._id))
          .map((t) => (
        <div
          key={t._id}
          className="relative border rounded-lg p-4 mb-4 flex justify-between items-center bg-white shadow-sm"
        >

          <button
            onClick={() => hideToken(t._id)}
            className="absolute top-2 right-4 text-gray-500 text-3xl font-bold"
          >
            ×
          </button>
          
          <div className="space-y-1">
            <p className="font-semibold text-gray-800">
              {t.userId?.name}
            </p>

            <p className="text-sm text-gray-600">
              <span className="font-medium">Service:</span>{" "}
              {t.serviceId?.name}
            </p>

            <p className="text-sm text-gray-600">
              <span className="font-medium">Purpose:</span>{" "}
              {t.purpose}
            </p>

            <p className="text-sm text-gray-600">
              Token #{t.tokenNumber}
            </p>

            <p className="text-sm">
              Status:{" "}
              <span
                className={`font-medium ${
                  t.status === "accepted"
                    ? "text-blue-600"
                    : t.status === "completed"
                    ? "text-green-600"
                    : "text-yellow-600"
                }`}
              >
                {t.status}
              </span>
            </p>
          </div>

          <div>
            {t.status === "requested" && (
              <button
                onClick={() => accept(t._id)}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
              >
                Accept
              </button>
            )}

            {t.status === "accepted" && (
              <button
                onClick={() => complete(t._id)}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
              >
                Complete
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminTokens;
