
import React from 'react';

// Helper Component for basic Markdown rendering
export const SimpleMarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
  if (!content) return null;

  const renderTable = (tableLines: string[]) => {
    const headerLine = tableLines[0];
    const dividerLine = tableLines[1];
    const bodyLines = tableLines.slice(2);

    if (!dividerLine || !dividerLine.includes('|')) return <p>{tableLines.join('\n')}</p>;

    const headers = headerLine.split('|').map(h => h.trim()).filter(h => h.length > 0);
    const rows = bodyLines.map(rowLine => rowLine.split('|').map(cell => cell.trim()).filter(c => c.length > 0));

    return (
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
        <thead className="bg-gray-50 dark:bg-gray-800">
          <tr>
            {headers.map((header, i) => (
              <th key={i} scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">{header}</th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
          {rows.map((row, i) => (
            <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-800">
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-2 text-sm text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: cell.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}></td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  };

  const lines = content.split('\n');
  // FIX: Refactored rendering logic to be more robust and type-safe.
  // The previous implementation incorrectly mixed element types in the `elements` array,
  // causing a TypeScript error. This new approach uses buffers for different
  // content blocks (lists, tables) and "flushes" them as complete React elements.
  const elements: React.ReactNode[] = [];
  let currentTable: string[] = [];
  let currentList: React.ReactElement[] = [];

  const flushList = (key: string | number) => {
    if (currentList.length > 0) {
      elements.push(<ul key={`list-${key}`} className="list-disc ml-5 space-y-1">{currentList}</ul>);
      currentList = [];
    }
  };

  const flushTable = (key: string | number) => {
    if (currentTable.length > 0) {
      elements.push(<div key={`table-${key}`} className="my-4 overflow-x-auto">{renderTable(currentTable)}</div>);
      currentTable = [];
    }
  };

  lines.forEach((line, index) => {
    if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
      flushList(index);
      currentTable.push(line);
    } else if (line.startsWith('* ')) {
      flushTable(index);
      currentList.push(<li key={index} dangerouslySetInnerHTML={{ __html: line.replace('* ', '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}></li>);
    } else {
      flushList(index);
      flushTable(index);

      if (line.startsWith('### ')) {
        elements.push(<h3 key={index} className="text-xl font-semibold mt-4 mb-2 text-white">{line.replace('### ', '')}</h3>);
      } else if (line.startsWith('## ')) {
        elements.push(<h2 key={index} className="text-2xl font-bold mt-6 mb-3 text-white">{line.replace('## ', '')}</h2>);
      } else if (line.trim() !== '') {
        elements.push(<p key={index} className="my-2" dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}></p>);
      }
    }
  });

  flushList('last');
  flushTable('last');


  return <div className="prose prose-sm dark:prose-invert max-w-none">{elements}</div>;
};
