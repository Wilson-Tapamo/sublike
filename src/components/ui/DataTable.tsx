import React from 'react';

interface Column<T> {
  header: string;
  accessor: keyof T | ((item: T) => React.ReactNode);
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  title?: string;
}

export function DataTable<T extends { id: string | number }>({ data, columns, title }: DataTableProps<T>) {
  return (
    <div className="bg-surface-low rounded-2xl overflow-hidden border border-outline/5 shadow-xl">
      {title && (
        <div className="p-6 border-b border-outline/10">
          <h2 className="text-xl font-bold font-manrope text-foreground">{title}</h2>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-high/50 text-on-surface-variant uppercase text-xs font-semibold tracking-widest">
              {columns.map((column, i) => (
                <th key={i} className="px-6 py-4 border-b border-outline/10">
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-outline/5">
            {data.map((item) => (
              <tr 
                key={item.id} 
                className="hover:bg-surface-high/30 transition-colors group"
              >
                {columns.map((column, i) => (
                  <td key={i} className="px-6 py-4 text-sm text-foreground/90 whitespace-nowrap">
                    {typeof column.accessor === 'function' 
                      ? column.accessor(item) 
                      : (item[column.accessor] as React.ReactNode)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
