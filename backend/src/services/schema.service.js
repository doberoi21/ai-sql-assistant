import { pool } from "../db/pool.js";

export async function getDatabaseSchema() {
  const query = `
    SELECT
      table_name,
      column_name,
      data_type
    FROM information_schema.columns
    WHERE table_schema = 'public'
    ORDER BY table_name, ordinal_position;
  `;

  const result = await pool.query(query);

  const schema = {};

  for (const row of result.rows) {
    if (!schema[row.table_name]) {
      schema[row.table_name] = [];
    }

    schema[row.table_name].push(`${row.column_name} (${row.data_type})`);
  }

  let schemaText = "";

  for (const table in schema) {
    schemaText += `${table}: ${schema[table].join(", ")}\n`;
  }

  return schemaText;
}