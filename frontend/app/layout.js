export const metadata = {
  title: 'AI SQL Assistant',
  description: 'Ask database questions in natural language.'
};

const styles = `
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; font-family: Arial, Helvetica, sans-serif; background: #0b1020; color: #e5e7eb; }
  a { color: inherit; text-decoration: none; }
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <style>{styles}</style>
        {children}
      </body>
    </html>
  );
}
