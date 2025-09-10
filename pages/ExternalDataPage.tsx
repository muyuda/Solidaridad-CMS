import React, { useState, useMemo } from 'react';
import { externalDatasets } from '../constants';
import type { Dataset } from '../types';
import { SearchIcon, FilterIcon, PlusIcon, CloseIcon, IconCsv, IconXlsx, ViewIcon, DeleteIcon, IconUpload } from '../components/icons/Icons';
import ExternalDataDetailPage from './ExternalDataDetailPage';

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

const ExternalDataPage: React.FC = () => {
  const [datasets, setDatasets] = useState<Dataset[]>(externalDatasets);
  const [view, setView] = useState<'list' | 'detail'>('list');
  const [selectedDataset, setSelectedDataset] = useState<Dataset | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [fileTypeFilter, setFileTypeFilter] = useState('');

  const filteredDatasets = useMemo(() => {
    return datasets
      .filter(ds => ds.name.toLowerCase().includes(searchTerm.toLowerCase()))
      .filter(ds => fileTypeFilter ? ds.fileType === fileTypeFilter : true);
  }, [datasets, searchTerm, fileTypeFilter]);

  const handleViewDetails = (dataset: Dataset) => {
    setSelectedDataset(dataset);
    setView('detail');
  };

  const handleDelete = (datasetId: string) => {
    if (window.confirm('Are you sure you want to delete this dataset?')) {
      setDatasets(prev => prev.filter(ds => ds.id !== datasetId));
    }
  };

  const handleBackToList = () => {
    setSelectedDataset(null);
    setView('list');
  };

  const renderAddModalContent = () => (
    <form onSubmit={(e) => { e.preventDefault(); setIsAddModalOpen(false); }}>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Dataset Name</label>
          <input 
            type="text" 
            placeholder="e.g., Laporan Panen 2024"
            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Upload File (CSV or XLSX)</label>
          <div className="mt-2 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
            <div className="space-y-1 text-center">
              <IconUpload className="mx-auto h-12 w-12 text-gray-400" />
              <div className="flex text-sm text-gray-600">
                <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-primary hover:text-yellow-500 focus-within:outline-none">
                  <span>Upload a file</span>
                  <input id="file-upload" name="file-upload" type="file" className="sr-only" accept=".csv,.xlsx" />
                </label>
                <p className="pl-1">or drag and drop</p>
              </div>
              <p className="text-xs text-gray-500">CSV, XLSX up to 10MB</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-6 flex justify-end">
        <button type="button" onClick={() => setIsAddModalOpen(false)} className="mr-2 px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancel</button>
        <button type="submit" className="px-4 py-2 bg-primary text-secondary rounded-md hover:bg-yellow-400 font-semibold">Add Dataset</button>
      </div>
    </form>
  );

  if (view === 'detail' && selectedDataset) {
    return <ExternalDataDetailPage dataset={selectedDataset} onBack={handleBackToList} />;
  }

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="relative w-full md:w-1/3">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="text"
              placeholder="Search datasets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="flex items-center gap-2">
              <FilterIcon className="w-5 h-5 text-gray-500" />
              <select 
                onChange={(e) => setFileTypeFilter(e.target.value)}
                value={fileTypeFilter}
                className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">All File Types</option>
                <option value="CSV">CSV</option>
                <option value="XLSX">XLSX</option>
              </select>
            </div>
            <button onClick={() => setIsAddModalOpen(true)} className="flex items-center gap-2 bg-primary text-secondary font-semibold px-4 py-2 rounded-lg hover:bg-yellow-400 transition-colors">
              <PlusIcon className="w-5 h-5" />
              <span>Add Dataset</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDatasets.map(dataset => (
          <div key={dataset.id} className="bg-white rounded-lg shadow-sm overflow-hidden flex flex-col">
            <div className="p-6 flex-grow">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {dataset.fileType === 'CSV' ? <IconCsv className="w-8 h-8 text-green-600" /> : <IconXlsx className="w-8 h-8 text-blue-600" />}
                  <h3 className="text-lg font-bold text-gray-800 break-words">{dataset.name}</h3>
                </div>
              </div>
              <div className="mt-4 space-y-2 text-sm text-gray-600">
                <p><strong>Rows:</strong> {dataset.rowCount.toLocaleString()}</p>
                <p><strong>Columns:</strong> {dataset.columnCount}</p>
                <p><strong>Size:</strong> {dataset.size}</p>
                <p><strong>Uploaded:</strong> {dataset.uploadDate}</p>
              </div>
            </div>
            <div className="bg-gray-50 p-4 flex justify-end items-center gap-2 border-t">
              <button onClick={() => handleViewDetails(dataset)} className="flex items-center gap-1 text-sm text-blue-600 hover:underline" title="View Details">
                <ViewIcon className="w-4 h-4" /> View
              </button>
              <button onClick={() => handleDelete(dataset.id)} className="flex items-center gap-1 text-sm text-red-600 hover:underline" title="Delete Dataset">
                <DeleteIcon className="w-4 h-4" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
      
       <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add New Dataset">
        {renderAddModalContent()}
      </Modal>
    </div>
  );
};

export default ExternalDataPage;