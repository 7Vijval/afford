import React, { useState } from "react";

const data = [
  { Type: "Placement", Message: "afford Hiring", Timestamp: "2026-05-01 11:00:00" },
  { Type: "Result", Message: "Exam Result", Timestamp: "2026-05-01 09:00:00" },
  { Type: "Event", Message: "Hackathon", Timestamp: "2026-04-30 18:00:00" },
  { Type: "Placement", Message: "Amazon Drive", Timestamp: "2026-05-01 08:30:00" },
  { Type: "Event", Message: "Workshop", Timestamp: "2026-04-29 12:00:00" },
  { Type: "Result", Message: "Midterm", Timestamp: "2026-04-28 15:00:00" }
];

function App() {
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [read, setRead] = useState({});
  const limit = 2;

  const filtered =
    filter === "All" ? data : data.filter((n) => n.Type === filter);

  const start = (page - 1) * limit;
  const paginated = filtered.slice(start, start + limit);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Notifications</h2>

      {/* Filter */}
      <select onChange={(e) => setFilter(e.target.value)}>
        <option>All</option>
        <option>Placement</option>
        <option>Result</option>
        <option>Event</option>
      </select>

      {/* List */}
      {paginated.map((n, i) => (
        <div key={i} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
          <h4>{n.Type}</h4>
          <p>{n.Message}</p>
          <small>{n.Timestamp}</small>

          <button onClick={() => setRead({ ...read, [i]: true })}>
            Mark as Read
          </button>

          {!read[i] && <span style={{ color: "red" }}> NEW</span>}
        </div>
      ))}

      {/* Pagination */}
      <button onClick={() => setPage(page - 1)} disabled={page === 1}>
        Prev
      </button>
      <button onClick={() => setPage(page + 1)}>
        Next
      </button>
    </div>
  );
}

export default App;