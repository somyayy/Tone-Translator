import React, { useState } from "react";
import axios from "axios";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const convertTone = async () => {
    try {
      const response = await axios.post("http://localhost:5000/convert", {
        text: input,
      });

      setResult(response.data.formalText);
    } catch (err) {
      setResult("⚠️ Server error. Make sure backend is running.");
    }
  };

  return (
    <div style={{ height:"100vh", display:"flex", justifyContent:"center", alignItems:"center", flexDirection:"column" }}>
      <h1>Tone Translator</h1>
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Write informal message..."
        style={{ width:"300px", height:"120px"}}
      ></textarea>
      <button onClick={convertTone}>Convert Tone</button>

      <div style={{ marginTop:"20px", padding:"15px", background:"white", borderRadius:"10px", width:"350px" }}>
        <strong>Formal Message:</strong>
        <p>{result}</p>
      </div>
    </div>
  );
}

export default App;