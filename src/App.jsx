import { useState } from "react";
import "./App.css";

function App() {
  const [code, setCode] = useState(
`public class Main {
    public static void main(String[] args) {
        System.out.println("Hello DevJudge");
    }
}`
  );
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const runCode = async () => {
    setLoading(true);
    setOutput("");

    try {
      const res = await fetch("https://devjudge-backend.onrender.com/api/judge/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, input: "" }),
      });

      const data = await res.json();
      setOutput(data.output || data.error);
    } catch (err) {
      setOutput("Server error");
    }

    setLoading(false);
  };

  return (
    <div className="app">
      <h1>⚡ DevJudge – Online Code Judge</h1>

      <textarea
        className="editor"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />

      <button onClick={runCode} disabled={loading}>
        {loading ? "Running..." : "Run Code"}
      </button>

      <div className="output">
        <h3>Output</h3>
        <pre>{output}</pre>
      </div>
    </div>
  );
}

export default App;
