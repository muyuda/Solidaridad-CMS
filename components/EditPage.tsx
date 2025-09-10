import React, { useState } from 'react';
import { ChevronLeftIcon, SaveIcon, IconUpload } from './icons/Icons';
import type { CrudPageProps } from '../types';

interface EditPageProps<T> {
  item: T;
  pageProps: CrudPageProps<T>;
  onBack: () => void;
  onUpdateItem: (updatedItem: T) => void;
}

const EditPage = <T extends { id: string }>({ item, pageProps, onBack, onUpdateItem }: EditPageProps<T>) => {
  const [formData, setFormData] = useState<T>(item);

  const handleChange = (field: keyof T, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateItem(formData);
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm animate-fade-in">
      <form onSubmit={handleSubmit}>
        <div className="flex justify-between items-center mb-6 border-b pb-4">
          <h2 className="text-2xl font-bold text-gray-800">Edit: {pageProps.title}</h2>
          <div className="flex items-center gap-2">
            <button type="button" onClick={onBack} className="flex items-center gap-2 bg-gray-200 text-gray-800 font-semibold px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors">
              <ChevronLeftIcon className="w-5 h-5" />
              <span>Cancel</span>
            </button>
            <button type="submit" className="flex items-center gap-2 bg-primary text-secondary font-semibold px-4 py-2 rounded-lg hover:bg-yellow-400 transition-colors">
              <SaveIcon className="w-5 h-5" />
              <span>Save Changes</span>
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pageProps.columns.map(col => {
            if (String(col.accessor).toLowerCase() === 'id' || col.render) {
              return (
                <div key={String(col.accessor)}>
                  <label className="block text-sm font-medium text-gray-700">{col.header}</label>
                  <div className="mt-1 text-gray-900 bg-gray-50 p-2 rounded-md h-[42px] flex items-center">
                    {col.render ? col.render(item) : String(item[col.accessor as keyof T] ?? '')}
                  </div>
                </div>
              );
            }
            return (
              <div key={String(col.accessor)}>
                <label htmlFor={String(col.accessor)} className="block text-sm font-medium text-gray-700">{col.header}</label>
                <input 
                  type="text" 
                  id={String(col.accessor)}
                  name={String(col.accessor)}
                  value={String(formData[col.accessor as keyof T] ?? '')}
                  onChange={(e) => handleChange(col.accessor, e.target.value)}
                  className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                />
              </div>
            );
          })}
           {pageProps.title === 'Informasi Kebun' && (
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Upload Image for OCR</label>
              <div className="mt-2 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                  <div className="space-y-1 text-center">
                      <IconUpload className="mx-auto h-12 w-12 text-gray-400" />
                      <div className="flex text-sm text-gray-600">
                      <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-primary hover:text-yellow-500 focus-within:outline-none">
                          <span>Upload a file</span>
                          <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/*" />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                  </div>
              </div>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

export default EditPage;