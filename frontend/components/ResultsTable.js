export default function ResultsTable({ columns, rows }) {
  if (!columns?.length) {
    return <p style={{ color: '#94a3b8' }}>No rows returned.</p>;
  }

  return (
    <div style={{ overflowX: 'auto', border: '1px solid #25304e', borderRadius: 12 }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', background: '#0f172a' }}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column}
                style={{
                  textAlign: 'left',
                  padding: 12,
                  borderBottom: '1px solid #25304e',
                  color: '#93c5fd',
                  fontSize: 14
                }}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {columns.map((column) => (
                <td
                  key={`${index}-${column}`}
                  style={{ padding: 12, borderBottom: '1px solid #1e293b', color: '#e2e8f0' }}
                >
                  {String(row[column] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
