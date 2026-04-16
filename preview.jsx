import React, { useEffect, useState } from "react";

function App() {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/rooms")
      .then(res => res.json())
      .then(data => setRooms(data));
  }, []);

  return (
    <div>
      <h1>🏠 Air VnV</h1>

      {rooms.map((room, index) => (
        <div key={index}>
          <h3>{room.title}</h3>
          <p>{room.location}</p>
          <p>₹{room.price}</p>
        </div>
      ))}
    </div>
  );
}

export default App;