"use client";

import { useState } from "react";
import { askDatabase } from "../lib/api";
import ResultsTable from "../components/ResultsTable";

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

const examples = [
  "Show top 5 products by revenue",
  "Show monthly revenue for the last 6 months",
  "Which customers placed the most orders",
  "Show daily order count for the last 30 days",
];

export default function HomePage() {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);

    try {
      const data = await askDatabase(question);
      setResult(data);
    } catch (err) {
      alert(err.message);
    }

    setLoading(false);
  }

  // Detect if visualization should appear
  const shouldShowChart =
    result &&
    result.rows &&
    result.rows.length > 0 &&
    result.columns &&
    result.columns.length >= 2;

  return (
    <main
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "40px 20px",
      }}
    >
      <h1 style={{ fontSize: 36, marginBottom: 10 }}>AI SQL Assistant</h1>

      <p style={{ color: "#94a3b8", marginBottom: 30 }}>
        Ask analytics questions in plain English. The assistant generates safe
        SQL, runs it on PostgreSQL, explains the query, and visualizes the
        results.
      </p>

      {/* Question Input */}
      <form onSubmit={handleSubmit}>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          rows={4}
          placeholder="Ask a question..."
          style={{
            width: "100%",
            background: "#0b1020",
            border: "1px solid #25304e",
            borderRadius: 12,
            padding: 14,
            color: "#fff",
            resize: "vertical",
          }}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            marginTop: 16,
            padding: "12px 20px",
            borderRadius: 10,
            background: "#2563eb",
            color: "#fff",
            border: "none",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          {loading ? "Generating..." : "Generate SQL"}
        </button>
      </form>

      {/* Example Prompts */}
      <div
        style={{
          marginTop: 20,
          display: "flex",
          gap: 10,
          flexWrap: "wrap",
        }}
      >
        {examples.map((ex) => (
          <button
            key={ex}
            onClick={() => setQuestion(ex)}
            style={{
              padding: "8px 14px",
              borderRadius: 20,
              border: "1px solid #25304e",
              background: "#111827",
              color: "#cbd5e1",
              cursor: "pointer",
              fontSize: 13,
            }}
          >
            {ex}
          </button>
        ))}
      </div>

      {result && (
        <div style={{ marginTop: 40 }}>
          {/* Generated SQL */}
          <section style={{ marginBottom: 40 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 10,
              }}
            >
              <h2 style={{ margin: 0 }}>Generated SQL</h2>

              <button
                onClick={() => navigator.clipboard.writeText(result.sql)}
                style={{
                  background: "#1f2937",
                  border: "1px solid #374151",
                  color: "#cbd5e1",
                  borderRadius: 6,
                  padding: "6px 10px",
                  cursor: "pointer",
                  fontSize: 13,
                }}
              >
                Copy SQL
              </button>
            </div>

            <SyntaxHighlighter
              language="sql"
              style={vscDarkPlus}
              wrapLines
              wrapLongLines
              customStyle={{
                borderRadius: 12,
                fontSize: 14,
                padding: 20,
                maxHeight: 220,
                overflowY: "auto",
              }}
            >
              {result.sql}
            </SyntaxHighlighter>
          </section>

          {/* Explanation */}
          <section style={{ marginBottom: 40 }}>
            <h2>Explanation</h2>
            <p
              style={{
                color: "#cbd5e1",
                lineHeight: 1.6,
              }}
            >
              {result.explanation}
            </p>
          </section>

          {/* Results Table */}
          <section style={{ marginBottom: 40 }}>
            <h2>Results</h2>

            <ResultsTable
              columns={result.columns}
              rows={result.rows}
            />
          </section>

          {/* Visualization (auto fallback) */}
          {shouldShowChart && (
            <section style={{ marginBottom: 40 }}>
              <h2>Visualization</h2>

              <div
                style={{
                  width: "100%",
                  height: 420,
                  background: "#0b1020",
                  borderRadius: 12,
                  padding: 20,
                }}
              >
                <ResponsiveContainer width="100%" height="100%">
                  {result.chartType === "line" ? (
                    <LineChart data={result.rows}>
                      <XAxis dataKey={result.columns[0]} />
                      <YAxis />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey={result.columns[1]}
                        stroke="#2563eb"
                        strokeWidth={3}
                      />
                    </LineChart>
                  ) : (
                    <BarChart data={result.rows}>
                      <XAxis dataKey={result.columns[0]} />
                      <YAxis />
                      <Tooltip />
                      <Bar
                        dataKey={result.columns[1]}
                        fill="#2563eb"
                      />
                    </BarChart>
                  )}
                </ResponsiveContainer>
              </div>
            </section>
          )}
        </div>
      )}
    </main>
  );
}