import React from 'react';
import type { Dataset } from '../types';
import { ChevronLeftIcon } from '../components/icons/Icons';

interface ExternalDataDetailPageProps {
  dataset: Dataset;
  onBack: () => void;
}

const ExternalDataDetailPage: React.FC<ExternalDataDetailPageProps> = ({ dataset, onBack }) => {
  return (
    <div className="animate-fade-in space-y-6">
       <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Dataset Details: {dataset.name}</h2>
        <button onClick={onBack} className="flex items-center gap-2 bg-white text-gray-800 font-semibold px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors border shadow-sm">
          <ChevronLeftIcon className="w-5 h-5" />
          <span>Back to List</span>
        </button>
      </div>
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Column: Schema */}
        <div className="lg:w-1/3">
          <div className="bg-white p-6 rounded-lg shadow-sm h-full">
            <h3 className="text-lg font-semibold text-gray-800 border-b pb-3 mb-4">Dataset Columns ({dataset.columns.length})</h3>
            <ul className="space-y-2 max-h-[calc(100vh-20rem)] overflow-y-auto pr-2">
              {dataset.columns.map(col => (
                <li key={col.name} className="flex justify-between items-center p-2 bg-gray-50 rounded-md">
                  <span className="font-mono text-sm text-gray-700">{col.name}</span>
                  <span className="text-xs font-semibold text-gray-500 bg-gray-200 px-2 py-0.5 rounded-full">{col.type}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Data Preview */}
        <div className="lg:w-2/3">
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <h3 className="text-lg font-semibold text-gray-800 p-6 border-b">Data Preview (First {dataset.dataPreview.length} rows)</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-gray-600">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                  <tr>
                    {dataset.columns.map(col => (
                      <th key={col.name} className="px-6 py-3 whitespace-nowrap">{col.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dataset.dataPreview.map((row, rowIndex) => (
                    <tr key={rowIndex} className="bg-white border-b hover:bg-gray-50">
                      {dataset.columns.map(col => (
                        <td key={`${rowIndex}-${col.name}`} className="px-6 py-4 whitespace-nowrap font-mono">
                          {String(row[col.name] ?? 'N/A')}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExternalDataDetailPage;