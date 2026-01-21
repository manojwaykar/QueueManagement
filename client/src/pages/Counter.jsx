import api from "../services/api";

const COUNTER_ID = "696a5e4e951499410d6ff6a2";

    const styles = {
    container: {
        maxWidth: "400px",
        margin: "40px auto",
        textAlign: "center",
    },
    };

const Counter = () => {
  const next = async () => {
    await api.post(`/counters/${COUNTER_ID}/next`);
    alert("Next customer served");
  };

    return (
    <div style={styles.container}>
        <h2>Counter Dashboard</h2>
        <p style={{ color: "#9ca3af" }}>
        Click when the current customer is served
        </p>

        <button onClick={next} style={{ marginTop: "15px" }}>
          Next Customer
        </button>
    </div>
    );



};

export default Counter;
