import { useEffect, useState } from "react";
import { testApi } from "../services/api";
import ResultChart from "../components/ResultChart";
import "./Home.css";

function Home() {
  const [url, setUrl] = useState("");
  const [requests, setRequests] = useState(10);
  const [concurrency, setConcurrency] = useState(5);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [history, setHistory] = useState(() => {
    try {
      const savedHistory = JSON.parse(
          localStorage.getItem("apiHistory") || "[]"
      );
      return Array.isArray(savedHistory) ? savedHistory : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
        "apiHistory",
        JSON.stringify(history)
    );
  }, [history]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");

    try {
      const parsedUrl = new URL(url.trim());

      if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        throw new Error();
      }
    } catch {
      setError("Please enter a valid HTTP or HTTPS URL.");
      return;
    }

    const requestCount = Number(requests);
    const concurrencyCount = Number(concurrency);

    if (
        !Number.isInteger(requestCount) ||
        !Number.isInteger(concurrencyCount) ||
        requestCount < 1 ||
        concurrencyCount < 1
    ) {
      setError("Requests and concurrency must be positive integers.");
      return;
    }

    if (concurrencyCount > requestCount) {
      setError("Concurrency cannot exceed total requests.");
      return;
    }

    setLoading(true);
    setResult(null);

    const data = {
      url: url.trim(),
      method: "GET",
      requests: requestCount,
      concurrency: concurrencyCount,
    };

    try {
      const res = await testApi(data);

      setResult(res);

      setHistory((prev) => [
        {
          ...res,
          url: data.url,
          requests: requestCount,
          concurrency: concurrencyCount,
          timestamp: new Date().toLocaleString(),
        },
        ...prev,
      ]);
    } catch (err) {
      console.error(err);
      setError("API test failed. Check your URL and backend connection.");
    } finally {
      setLoading(false);
    }
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("apiHistory");
  };

  return (
      <div className="analyzer">
        <header className="dashboard-header">
          <div className="brand">
            <div className="brand-icon">⚡</div>

            <div>
              <h1>API Analyzer</h1>
              <p>Performance Testing Dashboard</p>
            </div>
          </div>

          <a
              className="github-link"
              href="https://github.com/amankr-pixel/api-performance-tester"
              target="_blank"
              rel="noreferrer"
          >
            GitHub ↗
          </a>
        </header>

        <main className="dashboard-content">
          <section className="panel">
            <h2>Configure Test</h2>
            <p className="subtitle">
              Analyze API latency and concurrent requests.
            </p>

            <form onSubmit={handleSubmit}>
              <label htmlFor="api-url">Target API Endpoint</label>

              <div className="url-group">
                <span className="method">GET</span>

                <input
                    id="api-url"
                    type="url"
                    placeholder="https://api.example.com"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    required
                />
              </div>

              <div className="input-grid">
                <div>
                  <label htmlFor="requests">Total Requests</label>
                  <input
                      id="requests"
                      type="number"
                      min="1"
                      value={requests}
                      onChange={(e) => setRequests(e.target.value)}
                      required
                  />
                </div>

                <div>
                  <label htmlFor="concurrency">Concurrency</label>
                  <input
                      id="concurrency"
                      type="number"
                      min="1"
                      value={concurrency}
                      onChange={(e) => setConcurrency(e.target.value)}
                      required
                  />
                </div>
              </div>

              <button
                  type="submit"
                  className="run-button"
                  disabled={loading}
              >
                {loading ? (
                    <>
                      <span className="spinner"></span>
                      Testing API...
                    </>
                ) : (
                    "▶ Run Performance Test"
                )}
              </button>
            </form>

            {error && (
                <div className="error-message" role="alert">
                  {error}
                </div>
            )}
          </section>

          {loading && (
              <div className="loading-panel" role="status">
                <span className="spinner"></span>
                Executing API requests...
              </div>
          )}

          {!loading && result && (
              <>
                <h2 className="section-title">
                  Performance Overview
                </h2>

                <div className="metrics-grid">
                  <div className="metric-card average">
                    <p>Average Latency</p>
                    <h2>{result.averageTime} <span>ms</span></h2>
                  </div>

                  <div className="metric-card minimum">
                    <p>Minimum Latency</p>
                    <h2>{result.minTime} <span>ms</span></h2>
                  </div>

                  <div className="metric-card maximum">
                    <p>Maximum Latency</p>
                    <h2>{result.maxTime} <span>ms</span></h2>
                  </div>

                  <div className="metric-card success">
                    <p>Successful Requests</p>
                    <h2>{result.successCount}</h2>
                  </div>
                </div>

                <section className="panel chart-panel">
                  <h2>Latency Analysis</h2>
                  <p className="subtitle">
                    Comparison of API response times
                  </p>

                  <ResultChart result={result} />
                </section>
              </>
          )}

          <section className="panel">
            <div className="history-header">
              <div>
                <h2>Test History</h2>
                <p className="subtitle">
                  {history.length} recorded tests
                </p>
              </div>

              <button
                  className="clear-button"
                  onClick={clearHistory}
                  disabled={history.length === 0}
              >
                Clear History
              </button>
            </div>

            {history.length === 0 ? (
                <div className="empty-history">
                  No tests recorded yet.
                  Run your first API test to get started.
                </div>
            ) : (
                <div className="history-list">
                  {history.map((item, index) => (
                      <div className="history-card" key={index}>
                        <div className="history-top">
                          <span className="method">GET</span>
                          <span className="timestamp">
                      {item.timestamp}
                    </span>
                        </div>

                        <p className="history-url">{item.url}</p>

                        <div className="history-metrics">
                    <span className="average">
                      AVG: {item.averageTime} ms
                    </span>

                          <span className="minimum">
                      MIN: {item.minTime} ms
                    </span>

                          <span className="maximum">
                      MAX: {item.maxTime} ms
                    </span>

                          <span className="success">
                      Success: {item.successCount}
                    </span>
                        </div>

                        {item.requests != null && (
                            <p className="history-details">
                              Requests: {item.requests} | Concurrency:{" "}
                              {item.concurrency}
                            </p>
                        )}
                      </div>
                  ))}
                </div>
            )}
          </section>

          <footer className="dashboard-footer">
            API Analyzer • Built by Aman Kumar
          </footer>
        </main>
      </div>
  );
}

export default Home;