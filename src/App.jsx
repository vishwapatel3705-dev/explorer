import React, { useState } from "react";
import Greeting from "./Greeting.jsX";


function App() {
  const [name, setName] = useState("Vishwa");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Simple React App</h1>

      <Greeting name={name} />

      <button onClick={() => setName("Patel")}>Change Name</button>
    </div>
  );
}

export default App;

