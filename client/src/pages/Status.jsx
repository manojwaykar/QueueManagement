import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import socket from "../services/socket";

  const styles = {
    container: {
      maxWidth: "400px",
      margin: "40px auto",
      textAlign: "center",
    },
    card: {
      padding: "20px",
      backgroundColor: "#111",
      borderRadius: "8px",
      marginTop: "20px",
    },
    note: {
      marginTop: "20px",
      color: "#9ca3af",
    },
  };

const Status = () => {
  const { state } = useLocation();

  useEffect(() => {
    socket.on("queueUpdated", (data) => {
      console.log("Queue Update:", data);
    });

    return () => {
      socket.off("queueUpdated");
    };
  }, []);

  if (!state) return <h3>No data</h3>;

  return (
    <div style={styles.container}>
      <h2>Queue Status</h2>

      <div style={styles.card}>
        <p><strong>Token Number:</strong> {state.tokenNumber}</p>
        <p><strong>Counter:</strong> {state.counter}</p>
        <p><strong>Position:</strong> {state.position}</p>
      </div>

      <p style={styles.note}>
         Please wait. You will be served soon.
      </p>
    </div>
  );



};

export default Status;
