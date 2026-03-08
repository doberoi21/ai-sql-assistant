import express from 'express';
import { getDatabaseSchema } from '../services/schema.service.js';
import { generateSqlFromQuestion } from '../services/sql-generator.service.js';
import { validateGeneratedSql } from '../services/sql-validator.service.js';
import { executeReadOnlyQuery } from '../services/query.service.js';

const router = express.Router();
const conversationHistory = [];

router.get('/health', async (_req, res) => {
  res.json({ ok: true });
});

router.post('/query', async (req, res) => {
  try {
    const question = req.body?.question?.trim();

    if (!question) {
      return res.status(400).json({ message: 'Question is required.' });
    }

    // NEW: add user message to history
    conversationHistory.push({
      role: "user",
      content: question
    });

    const schema = await getDatabaseSchema();

    const generation = await generateSqlFromQuestion({
      question,
      schema,
      history: conversationHistory   // NEW
    });

    const safeSql = validateGeneratedSql(generation.sql);

    const results = await executeReadOnlyQuery(safeSql);

    // NEW: store assistant response
    conversationHistory.push({
      role: "assistant",
      content: generation.sql
    });

    return res.json({
      question,
      sql: safeSql,
      explanation: generation.explanation || 'Generated from your question and schema.',
      chartType: generation.chartType || 'table',
      ...results
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message || 'Unexpected server error.'
    });
  }
});
export default router;
