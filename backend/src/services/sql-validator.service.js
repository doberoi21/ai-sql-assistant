import pkg from 'node-sql-parser';

const { Parser } = pkg;
const parser = new Parser();

const BLOCKED_KEYWORDS = ['DROP', 'DELETE', 'UPDATE', 'ALTER', 'TRUNCATE', 'INSERT', 'CREATE', 'GRANT', 'REVOKE'];

export function validateGeneratedSql(sql) {
  if (!sql || typeof sql !== 'string') {
    throw new Error('SQL was empty.');
  }

  const normalized = sql.trim().replace(/;+/g, '');
  const upperSql = normalized.toUpperCase();

  for (const keyword of BLOCKED_KEYWORDS) {
    if (upperSql.includes(keyword)) {
      throw new Error(`Blocked SQL keyword detected: ${keyword}`);
    }
  }

  let ast;
  try {
    ast = parser.astify(normalized, { database: 'PostgreSQL' });
  } catch {
    throw new Error('Generated SQL is not valid PostgreSQL syntax.');
  }

  const statements = Array.isArray(ast) ? ast : [ast];
  const allSelect = statements.every((statement) => statement.type === 'select');

  if (!allSelect) {
    throw new Error('Only SELECT queries are allowed.');
  }

  return normalized;
}
