import { useEffect } from "react";
import { useState } from "react";
import { testApi } from "../services/api";
import ResultChart from "../components/ResultChart";

function Home() {
  const [url, setUrl] = useState("");
  const [requests, setRequests] = useState(10);
  const [concurrency, setConcurrency] = useState(5);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedHistory = localStorage.getItem("apiHistory");

    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);
  useEffect(() => {
    localStorage.setItem("apiHistory", JSON.stringify(history));
  });
  const handleSubmit = async () => {
    setLoading(true);
    const data = {
      url,
      method: "GET",
      requests: Number(requests),
      concurrency: Number(concurrency),
    };

    try {
      const res = await testApi(data);
      setResult(res);

      setHistory((prev) => [
        { ...res, url, timestamp: new Date().toLocaleTimeString() },
        ...prev,
      ]);
    } catch (err) {
      console.error(err);
      alert("Error calling API");
    }
    setLoading(false);
  };

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "600px",
        margin: "auto",
        fontFamily: "Arial",
      }}
    >
      <h2> API Performance Tester </h2>
      <input
        placeholder="Enter API URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
      <br /> <br />
      <input
        type="number"
        placeholder="Requests"
        value={requests}
        onChange={(e) => setRequests(e.target.value)}
      />
      <br /> <br />
      <input
        type="number"
        placeholder="Concurrency"
        value={concurrency}
        onChange={(e) => setConcurrency(e.target.value)}
      />
      <br /> <br />
      <button
        onClick={handleSubmit}
        style={{
          padding: "10px 20px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        {" "}
        Test API{" "}
      </button>
      <br /> <br />
      {loading && <p>Testing API...</p>}
      {!loading && result && (
        <div>
          <h3>Results:</h3>

          <p>Average: {result.averageTime} ms</p>
          <p>Min: {result.minTime} ms</p>
          <p>Max: {result.maxTime} ms</p>
          <p>Success: {result.successCount}</p>

          <ResultChart result={result} />
        </div>
      )}
      <button
        onClick={() => {
          setHistory([]);
          localStorage.removeItem("apiHistroy");
        }}
        style={{ marginTop: "10px", padding: "8px 15px", cursor: "pointer" }}
      >
        Clear History
      </button>
      {history && history.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          <h3>Test History</h3>

          {history.map((item, index) => (
            <div
              key={index}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                marginBottom: "10px",
                borderRadius: "8px",
              }}
            >
              <p>
                <b>URL:</b> {item?.url}
              </p>
              <p>
                <b>Time:</b> {item?.timestamp}
              </p>
              <p>Avg: {item?.averageTime} ms</p>
              <p>Min: {item?.minTime} ms</p>
              <p>Max: {item?.maxTime} ms</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
