import { pool } from "../db/pool.js";

// Execute a read-only SQL query
export async function executeReadOnlyQuery(sql) {
  const result = await pool.query(sql);

  return {
    rows: result.rows,
    columns: result.fields.map((f) => f.name),
  };
}

// Save question + SQL for history
export async function saveQuery(question, sql) {
  await pool.query(
    "INSERT INTO query_history (question, sql_query) VALUES ($1,$2)",
    [question, sql]
  );
}