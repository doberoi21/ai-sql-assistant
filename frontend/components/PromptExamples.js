const EXAMPLES = [
  'Show top 5 products by revenue',
  'Show monthly revenue for the last 6 months',
  'Which customers placed the most orders',
  'Show daily order count for the last 30 days'
];

export default function PromptExamples({ onSelect }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12 }}>
      {EXAMPLES.map((example) => (
        <button
          key={example}
          type="button"
          onClick={() => onSelect(example)}
          style={{
            background: '#131a2f',
            color: '#cbd5e1',
            border: '1px solid #25304e',
            borderRadius: 999,
            padding: '10px 14px',
            cursor: 'pointer'
          }}
        >
          {example}
        </button>
      ))}
    </div>
  );
}
