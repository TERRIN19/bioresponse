import React from 'react';
import { PredictionRow } from '../types';

interface ResultsTableProps {
  data: PredictionRow[];
}

export const ResultsTable: React.FC<ResultsTableProps> = ({ data }) => {
  if (!data || data.length === 0) return null;

  return (
    <div className="w-full overflow-hidden bg-white border border-gray-200 rounded-lg shadow-sm">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
        <h3 className="text-lg font-semibold text-gray-800">Prediction Results</h3>
        <span className="px-3 py-1 text-xs font-medium text-gray-500 bg-white border border-gray-200 rounded-full">
          {data.length} records
        </span>
      </div>
      
      <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
        <table className="min-w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-gray-50 sticky top-0 z-10 text-gray-900 font-semibold uppercase tracking-wider text-xs">
            <tr>
              <th scope="col" className="px-6 py-3 border-b border-gray-200">
                Index
              </th>
              <th scope="col" className="px-6 py-3 border-b border-gray-200">
                Probability
              </th>
              <th scope="col" className="px-6 py-3 border-b border-gray-200">
                Prediction
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.map((row) => (
              <tr 
                key={row.index} 
                className="hover:bg-gray-50 transition-colors duration-150"
              >
                <td className="px-6 py-4 text-gray-500 font-mono">
                  {row.index}
                </td>
                <td className="px-6 py-4 text-gray-700 font-medium">
                  {row.probability.toFixed(4)}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      row.prediction === 1
                        ? 'bg-green-100 text-green-800 border border-green-200'
                        : 'bg-red-100 text-red-800 border border-red-200'
                    }`}
                  >
                    {row.prediction}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ResultsTable;