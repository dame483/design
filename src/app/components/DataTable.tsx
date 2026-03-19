interface DataTableProps {
  title: string;
  headers: string[];
  data: Array<{ [key: string]: string | number }>;
}

export function DataTable({ title, headers, data }: DataTableProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-200">
              {headers.map((header, index) => (
                <th key={index} className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIndex) => (
              <tr key={rowIndex} className="border-b border-gray-100 hover:bg-gray-50">
                {headers.map((header, cellIndex) => (
                  <td key={cellIndex} className="py-3 px-4 text-sm text-gray-600">
                    {row[header.toLowerCase().replace(' ', '_')]}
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
