import { EssayTableData } from '../../types/quiz';

interface QuestionDataTableProps {
  table: EssayTableData;
}

export function QuestionDataTable({ table }: QuestionDataTableProps) {
  return (
    <div className="space-y-2">
      {table.title ? (
        <div className="text-xs sm:text-sm font-semibold text-slate-800">
          {table.title}
        </div>
      ) : null}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-xs sm:text-sm border-collapse">
          <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
            <tr>
              {table.headers.map((header, idx) => (
                <th
                  key={idx}
                  scope="col"
                  className={`px-3.5 py-2.5 font-semibold whitespace-nowrap ${
                    idx >= 1 ? 'tabular-nums' : ''
                  }`}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-800">
            {table.rows.map((row, rowIdx) => (
              <tr key={rowIdx} className="hover:bg-slate-50/50">
                {row.map((cell, cellIdx) => (
                  <td
                    key={cellIdx}
                    className={`px-3.5 py-2.5 ${
                      cellIdx >= 1 ? 'tabular-nums' : ''
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          {table.totalRow ? (
            <tfoot className="bg-amber-50/70 border-t border-amber-200 font-bold text-slate-900">
              <tr>
                {table.totalRow.map((cell, idx) => (
                  <td key={idx} className="px-3.5 py-2.5 tabular-nums">
                    {cell}
                  </td>
                ))}
              </tr>
            </tfoot>
          ) : null}
        </table>
      </div>
      {table.note ? (
        <p className="text-xs text-slate-600 italic leading-relaxed">
          {table.note}
        </p>
      ) : null}
    </div>
  );
}
