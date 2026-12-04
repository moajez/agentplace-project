import React from 'react';

export function formatMessageText(text: string): React.ReactNode {
  if (!text) return null;

  // Split lines
  const lines = text.split('\n');

  return lines.map((line, lIdx) => {
    const parts = line.split(/(\*\*.*?\*\*)/g);
    return (
      <React.Fragment key={lIdx}>
        {parts.map((part, pIdx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={pIdx} className="font-semibold text-forest-900">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return part;
        })}
        {lIdx < lines.length - 1 && <br />}
      </React.Fragment>
    );
  });
}
