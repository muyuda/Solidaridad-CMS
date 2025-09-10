import React from 'react';
import { ChevronLeftIcon } from './icons/Icons';
import type { CrudPageProps } from '../types';

interface DetailPageProps<T> {
  item: T;
  pageProps: CrudPageProps<T>;
  onBack: () => void;
}

const DetailPage = <T extends object>({ item, pageProps, onBack }: DetailPageProps<T>) => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-sm animate-fade-in">
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-800">{pageProps.title} Details</h2>
        <button onClick={onBack} className="flex items-center gap-2 bg-gray-200 text-gray-800 font-semibold px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors">
          <ChevronLeftIcon className="w-5 h-5" />
          <span>Back to List</span>
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
        {pageProps.columns.map(col => (
          <div key={String(col.accessor)}>
            <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider">{col.header}</h4>
            <div className="mt-1 text-base text-gray-900 break-words bg-gray-50 p-3 rounded-md min-h-[44px] flex items-center">
              {col.render ? col.render(item) : String(item[col.accessor as keyof T] ?? 'N/A')}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DetailPage;
