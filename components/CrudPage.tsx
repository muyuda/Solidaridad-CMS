import React, { useState, useMemo } from 'react';
import type { CrudPageProps, Kebun } from '../types';
import { SearchIcon, FilterIcon, PlusIcon, EditIcon, DeleteIcon, ViewIcon, CloseIcon, ChevronLeftIcon, ChevronRightIcon, VerifyIcon, IconUpload } from './icons/Icons';

const Modal: React.FC<{ isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode }> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl transform transition-all" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center p-4 border-b">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800"><CloseIcon className="w-6 h-6" /></button>
        </div>
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
};

type EnrichedCrudPageProps<T> = CrudPageProps<T> & {
  onViewItem: (item: T) => void;
  onEditItem: (item: T) => void;
  onAddItem: (newItem: Omit<T, 'id'>) => void;
  onDeleteItem: (itemId: string) => void;
  onVerifyItem: (itemId: string) => void;
};

const CrudPage = <T extends { id: string },>(props: EnrichedCrudPageProps<T>) => {
  const { title, columns, data, searchableFields, filterableFields, onViewItem, onEditItem, onAddItem, onDeleteItem, onVerifyItem } = props;

  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newItem, setNewItem] = useState<Omit<T, 'id'>>({} as Omit<T, 'id'>);

  const ITEMS_PER_PAGE = 10;

  const filteredData = useMemo(() => {
    let filtered = data;
    if (searchTerm) {
      filtered = filtered.filter(item => 
        searchableFields.some(field => 
          String(item[field]).toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
    Object.entries(filters).forEach(([field, value]) => {
      if (value) {
        filtered = filtered.filter(item => String(item[field as keyof T]) === value);
      }
    });
    return filtered;
  }, [data, searchTerm, filters, searchableFields]);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredData.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredData, currentPage]);

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);

  const handleFilterChange = (field: keyof T, value: string) => {
    setFilters(prev => ({ ...prev, [field as string]: value }));
    setCurrentPage(1);
  };
  
  const openAddModal = () => {
    setNewItem({} as Omit<T, 'id'>)
    setIsAddModalOpen(true)
  };
  const closeAddModal = () => setIsAddModalOpen(false);
  
  const handleNewItemChange = (field: keyof T, value: any) => {
    setNewItem(prev => ({ ...prev, [field]: value }));
  };

  const handleAddItemSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddItem(newItem);
    closeAddModal();
  };

  const renderAddModalContent = () => (
    <form onSubmit={handleAddItemSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {columns.filter(c => c.accessor !== 'id').map(col => (
          <div key={String(col.accessor)}>
            <label className="block text-sm font-medium text-gray-700">{col.header}</label>
            <input 
              type="text" 
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
              onChange={(e) => handleNewItemChange(col.accessor, e.target.value)}
              required
            />
          </div>
        ))}
         {title === 'Informasi Kebun' && (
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
      <div className="mt-6 flex justify-end">
        <button type="button" onClick={closeAddModal} className="mr-2 px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancel</button>
        <button type="submit" className="px-4 py-2 bg-primary text-secondary rounded-md hover:bg-yellow-400 font-semibold">Add Item</button>
      </div>
    </form>
  );

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="relative w-full md:w-1/3">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto flex-wrap">
            {filterableFields.map(filter => (
              <div key={String(filter.field)} className="flex items-center gap-2">
                <FilterIcon className="w-5 h-5 text-gray-500" />
                <select 
                  onChange={(e) => handleFilterChange(filter.field, e.target.value)}
                  className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">All {filter.label}</option>
                  {filter.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </div>
            ))}
            <button onClick={openAddModal} className="flex items-center gap-2 bg-primary text-secondary font-semibold px-4 py-2 rounded-lg hover:bg-yellow-400 transition-colors">
              <PlusIcon className="w-5 h-5" />
              <span>Add New</span>
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-600">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                {columns.map(col => <th key={String(col.accessor)} className="px-6 py-3">{col.header}</th>)}
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((item) => (
                <tr key={item.id} className="bg-white border-b hover:bg-gray-50">
                  {columns.map(col => (
                    <td key={`${item.id}-${String(col.accessor)}`} className="px-6 py-4 whitespace-nowrap">
                      {col.render ? col.render(item) : String(item[col.accessor])}
                    </td>
                  ))}
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end items-center gap-2">
                       {title === 'Informasi Kebun' && ((item as unknown) as Kebun).status === 'Pending Verification' && (
                        <button onClick={() => onVerifyItem(item.id)} className="p-1 text-gray-500 hover:text-green-600" title="Verify Kebun">
                          <VerifyIcon className="w-5 h-5" />
                        </button>
                      )}
                      <button onClick={() => onViewItem(item)} className="p-1 text-gray-500 hover:text-blue-600" title="View Details"><ViewIcon className="w-5 h-5" /></button>
                      <button onClick={() => onEditItem(item)} className="p-1 text-gray-500 hover:text-yellow-600" title="Edit Item"><EditIcon className="w-5 h-5" /></button>
                      <button onClick={() => onDeleteItem(item.id)} className="p-1 text-gray-500 hover:text-red-600" title="Delete Item"><DeleteIcon className="w-5 h-5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
         <div className="flex justify-between items-center p-4">
          <span className="text-sm text-gray-700">
            Showing <span className="font-semibold">{(currentPage - 1) * ITEMS_PER_PAGE + 1}</span> to <span className="font-semibold">{Math.min(currentPage * ITEMS_PER_PAGE, filteredData.length)}</span> of <span className="font-semibold">{filteredData.length}</span> results
          </span>
          <div className="flex items-center gap-2">
            <button onClick={() => setCurrentPage(p => Math.max(1, p-1))} disabled={currentPage === 1} className="p-2 disabled:opacity-50"><ChevronLeftIcon className="w-5 h-5" /></button>
            <span className="text-sm font-semibold">{currentPage} / {totalPages}</span>
            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p+1))} disabled={currentPage === totalPages} className="p-2 disabled:opacity-50"><ChevronRightIcon className="w-5 h-5" /></button>
          </div>
        </div>
      </div>
      <Modal isOpen={isAddModalOpen} onClose={closeAddModal} title={`Add New ${title}`}>
        {renderAddModalContent()}
      </Modal>
    </div>
  );
};

export default CrudPage;