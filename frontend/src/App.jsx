import { useState, useEffect } from "react";

function App() {
  const [time, setTime] = useState("");

  const fetchTime = async () => {
    try {
      const res = await fetch("/api/time"); // ✅ proxy ใช้แค่นี้
      const data = await res.json();
      setTime(data.currentTime);
    } catch (err) {
      console.error("Error:", err);
      setTime("Error fetching time");
    }
  };

  useEffect(() => {
    fetchTime();
    const interval = setInterval(fetchTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: 20, textAlign: "center", fontFamily: "Arial" }}>
      <h1>Live Clock (Backend Time)</h1>
      <p style={{ fontSize: "2rem", marginTop: 20 }}>{time}</p>
    </div>
  );
}

export default App;
