export default function DataTable({ columns, data, keyField = 'id' }) {
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-10 bg-surface border border-border rounded-lg text-text-muted">
        No records found.
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto bg-surface border border-border rounded-lg shadow-sm">
      <table className="w-full text-left border-collapse">
        <thead className="bg-background border-b border-border text-xs uppercase text-text-muted font-heading tracking-wider">
          <tr>
            {columns.map((col, index) => (
              <th key={index} className="px-5 py-3 font-semibold whitespace-nowrap">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border text-sm">
          {data.map((row, rowIndex) => (
            <tr key={row[keyField] || rowIndex} className="hover:bg-background/50 transition-colors">
              {columns.map((col, colIndex) => (
                <td key={colIndex} className="px-5 py-4 text-text-main whitespace-nowrap">
                  {col.cell ? col.cell(row) : row[col.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}