import React, { useState, useEffect, useRef } from 'react';
import type { View } from '../../types';
import { ChevronLeftIcon, Layers, ListFilter, Calculator, SaveIcon, ChevronRightIcon, CloseIcon, PaletteIcon } from '../../components/icons/Icons';
import IndonesiaMap from '../../components/maps/IndonesiaMap';
import { mockColumns, mockDataSources, ColumnDefinition } from '../../constants-webgis';

interface WebGisViewEditorPageProps {
    view: View;
    onBack: () => void;
}

// --- START IN-PAGE HELPER COMPONENTS ---

const Modal: React.FC<{ isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode }> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg transform transition-all" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center p-4 border-b">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800"><CloseIcon className="w-6 h-6" /></button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

const AdvancedFilterModal: React.FC<{
    column: ColumnDefinition | null;
    isOpen: boolean;
    onClose: () => void;
    onApply: (config: any) => void;
}> = ({ column, isOpen, onClose, onApply }) => {
    if (!column) return null;

    const TEXT_OPERATORS = ['EQUALS', 'NOT EQUALS', 'CONTAINS', 'STARTS WITH', 'ENDS WITH', 'IS NULL', 'NOT NULL', 'IN', 'NOT IN'];
    const NUM_OPERATORS = ['=', '!=', '>', '>=', '<', '<=', 'BETWEEN', 'IS NULL', 'NOT NULL'];

    const operators = column.type === 'number' ? NUM_OPERATORS : TEXT_OPERATORS;
    
    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`Advanced Filter: ${column.name}`}>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Operator</label>
                    <select className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary">
                        {operators.map(op => <option key={op}>{op}</option>)}
                    </select>
                </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-700">Value</label>
                    <input type={column.type === 'number' ? 'number' : 'text'} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
                </div>
                 <div className="flex justify-end gap-2 pt-4">
                    <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancel</button>
                    <button onClick={() => { onApply({}); onClose(); }} className="px-4 py-2 bg-primary text-secondary rounded-md hover:bg-yellow-400 font-semibold">Apply Filter</button>
                </div>
            </div>
        </Modal>
    );
};


const FilterItem: React.FC<{
    column: ColumnDefinition;
    onRemove: () => void;
    onAdvanced: () => void;
}> = ({ column, onRemove, onAdvanced }) => {
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const popoverRef = useRef<HTMLDivElement>(null);
    
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
                setIsPopoverOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const hasCategories = column.type === 'varchar' && column.categories && column.categories.length > 0;
    
    const filteredCategories = column.categories?.filter(cat => 
        cat.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="relative" ref={popoverRef}>
            <div className="flex items-center justify-between bg-white p-2 text-sm rounded-md border shadow-sm">
                <button 
                    className="flex-1 text-left truncate hover:text-primary disabled:hover:text-current disabled:cursor-not-allowed"
                    onClick={() => {
                        if (hasCategories) {
                            setIsPopoverOpen(prev => !prev);
                            setSearchTerm(''); // Reset search on open
                        }
                    }}
                    disabled={!hasCategories}
                    title={hasCategories ? 'Click to set filter' : 'No categories available'}
                >
                    {column.name}
                </button>
                <div className="flex items-center">
                    <button onClick={onAdvanced} className="text-xs text-blue-600 hover:underline mr-2">Advanced</button>
                    <button onClick={onRemove} className="text-gray-400 hover:text-red-500"><CloseIcon className="w-4 h-4" /></button>
                </div>
            </div>
            {isPopoverOpen && hasCategories && (
                 <div className="absolute top-full left-0 mt-2 w-full bg-white border rounded-lg shadow-xl z-10 p-3 animate-fade-in">
                    <p className="text-xs font-semibold mb-2">Filter by {column.name}</p>
                     <input
                        type="text"
                        placeholder="Search categories..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onClick={(e) => e.stopPropagation()} // Prevent closing popover when clicking input
                        className="w-full px-2 py-1 mb-2 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    <div className="space-y-1 max-h-32 overflow-y-auto">
                        {filteredCategories?.map(cat => (
                            <label key={cat} className="flex items-center text-sm space-x-2 p-1 hover:bg-gray-100 rounded-md">
                                <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" />
                                <span>{cat}</span>
                            </label>
                        ))}
                        {filteredCategories?.length === 0 && (
                            <p className="text-xs text-gray-500 text-center py-2">No results found.</p>
                        )}
                    </div>
                 </div>
            )}
        </div>
    );
};

interface LayerConfig {
    id: string; name: string; color: string; dataSource: string;
    chosenColumn: string; layerType: 'Bubble Map' | 'Heatmap' | 'Polygon'; groupBy: string;
}

const LayerSetup: React.FC<{
    layer: LayerConfig;
    onUpdate: (updatedLayer: LayerConfig) => void;
}> = ({ layer, onUpdate }) => {
    const handleUpdate = (field: keyof LayerConfig, value: string) => {
        onUpdate({ ...layer, [field]: value });
    };

    return (
         <div className="border-t mt-3 pt-3 space-y-3">
            <h5 className="text-xs font-bold text-gray-500 uppercase">Layer Setup: {layer.name}</h5>
            <div>
                <label className="flex items-center justify-between text-sm font-medium text-gray-700">
                    Layer Color
                    <div className="relative w-6 h-6 rounded border border-gray-300" style={{ backgroundColor: layer.color }}>
                        <input type="color" value={layer.color} onChange={e => handleUpdate('color', e.target.value)} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                    </div>
                </label>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Data Source</label>
                <select value={layer.dataSource} onChange={e => handleUpdate('dataSource', e.target.value)} className="mt-1 block w-full text-sm px-2 py-1.5 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary">
                    {mockDataSources.map(ds => <option key={ds}>{ds}</option>)}
                </select>
            </div>
             <div>
                <label className="block text-sm font-medium text-gray-700">Chosen Column</label>
                <select value={layer.chosenColumn} onChange={e => handleUpdate('chosenColumn', e.target.value)} className="mt-1 block w-full text-sm px-2 py-1.5 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary">
                    {mockColumns.map(c => <option key={c.name}>{c.name}</option>)}
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Layer Type</label>
                <select value={layer.layerType} onChange={(e) => handleUpdate('layerType', e.target.value as LayerConfig['layerType'])} className="mt-1 block w-full text-sm px-2 py-1.5 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary">
                    {['Bubble Map', 'Heatmap', 'Polygon'].map(t => <option key={t}>{t}</option>)}
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Group By</label>
                <select value={layer.groupBy} onChange={e => handleUpdate('groupBy', e.target.value)} className="mt-1 block w-full text-sm px-2 py-1.5 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary">
                    {mockColumns.map(c => <option key={c.name}>{c.name}</option>)}
                </select>
            </div>
        </div>
    );
};

// --- END IN-PAGE HELPER COMPONENTS ---


const WebGisViewEditorPage: React.FC<WebGisViewEditorPageProps> = ({ view, onBack }) => {
    const [isPanelOpen, setIsPanelOpen] = useState(true);
    const [layers, setLayers] = useState<LayerConfig[]>([
        { id: 'L1', name: 'Layer 1', color: '#FFCC00', dataSource: 'Data Petani Jawa Barat', chosenColumn: 'Luas_Lahan', layerType: 'Polygon', groupBy: 'Jenis_Kelamin' },
        { id: 'L2', name: 'Layer 2', color: '#3B82F6', dataSource: 'Data Produksi Nasional', chosenColumn: 'Jumlah_Persil', layerType: 'Bubble Map', groupBy: 'Status_Kepemilikan' },
        { id: 'L3', name: 'Layer 3', color: '#EF4444', dataSource: 'Data Lahan Terverifikasi', chosenColumn: 'ID', layerType: 'Heatmap', groupBy: 'ID' },
    ]);
    const [activeLayerId, setActiveLayerId] = useState<string | null>('L1');
    const [filters, setFilters] = useState<ColumnDefinition[]>([{ name: 'Jenis_Kelamin', type: 'varchar', categories: ['Laki-laki', 'Perempuan'] }]);
    const [values, setValues] = useState<{agg: string, col: string}[]>([ { agg: 'SUM', col: 'Luas_Lahan' }, { agg: 'COUNT', col: 'NIK' } ]);
    const [isAdvancedModalOpen, setIsAdvancedModalOpen] = useState(false);
    const [advancedFilterColumn, setAdvancedFilterColumn] = useState<ColumnDefinition | null>(null);

    const handleDragStart = (e: React.DragEvent<HTMLDivElement>, columnName: string) => {
        e.dataTransfer.setData("text/plain", columnName);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => { e.preventDefault(); };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>, targetArea: 'filters' | 'values') => {
        e.preventDefault();
        const columnName = e.dataTransfer.getData("text/plain");
        if (!columnName) return;

        if (targetArea === 'filters') {
            const column = mockColumns.find(c => c.name === columnName);
            if (column && !filters.some(f => f.name === columnName)) {
                setFilters(prev => [...prev, column]);
            }
        } else if (targetArea === 'values' && !values.some(v => v.col === columnName)) {
            setValues(prev => [...prev, { agg: 'COUNT', col: columnName }]);
        }
    };
    
    const removeFilter = (colName: string) => setFilters(prev => prev.filter(c => c.name !== colName));
    const removeValue = (colName: string) => setValues(prev => prev.filter(v => v.col !== colName));
    
    const openAdvancedModal = (column: ColumnDefinition) => {
        setAdvancedFilterColumn(column);
        setIsAdvancedModalOpen(true);
    };

    const activeLayer = layers.find(l => l.id === activeLayerId);

    const handleLayerUpdate = (updatedLayer: LayerConfig) => {
        setLayers(prev => prev.map(l => l.id === updatedLayer.id ? updatedLayer : l));
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex animate-fade-in relative">
            <div className="flex-1 flex flex-col transition-all duration-300">
                <div className="absolute top-4 left-4 z-10">
                    <div className="flex items-center gap-4 bg-white/80 backdrop-blur-sm p-3 rounded-lg shadow-md">
                        <div>
                            <h2 className="text-xl font-bold text-gray-800">Editing View: {view.name}</h2>
                            <p className="text-xs text-gray-500">Type: {view.type}</p>
                        </div>
                        <div className="h-10 border-l border-gray-300"></div>
                        <div className="flex items-center gap-2">
                            <button onClick={onBack} className="flex items-center gap-2 bg-white text-gray-800 font-semibold px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors border shadow-sm">
                                <ChevronLeftIcon className="w-5 h-5" />
                                <span>Back</span>
                            </button>
                            <button className="flex items-center gap-2 bg-primary text-secondary font-semibold px-3 py-2 rounded-lg hover:bg-yellow-400 transition-colors shadow-sm">
                                <SaveIcon className="w-5 h-5" />
                                <span>Save</span>
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex-1 bg-white rounded-lg shadow-sm p-1 relative">
                    <div className="w-full h-full rounded-md overflow-hidden"><IndonesiaMap /></div>
                </div>
            </div>

            <aside className={`absolute top-0 right-0 h-full w-80 bg-white/90 backdrop-blur-sm shadow-lg flex-shrink-0 p-4 flex flex-col gap-4 overflow-y-auto transition-transform duration-300 ease-in-out ${isPanelOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <button onClick={() => setIsPanelOpen(!isPanelOpen)} className="absolute -left-4 top-1/2 -translate-y-1/2 bg-white p-1 rounded-l-md border shadow-md hover:bg-gray-100">
                    <ChevronRightIcon className={`w-5 h-5 transition-transform duration-300 ${isPanelOpen ? 'rotate-180' : ''}`} />
                </button>

                <div className="border bg-white/50 rounded-lg p-3">
                    <h4 className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2"><Layers className="w-4 h-4" /> Layer Management</h4>
                    <div className="space-y-1">
                        {layers.map(layer => (
                            <button key={layer.id} onClick={() => setActiveLayerId(layer.id)} className={`w-full text-left p-2 text-sm rounded-md ${activeLayerId === layer.id ? 'bg-primary/50 text-secondary font-semibold' : 'hover:bg-gray-100'}`}>
                                {layer.name}
                            </button>
                        ))}
                    </div>
                    {activeLayer && <LayerSetup layer={activeLayer} onUpdate={handleLayerUpdate} />}
                </div>

                <div className="border bg-white/50 rounded-lg p-3">
                    <h4 className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2">
                        <ListFilter className="w-4 h-4" /> Columns <span className="text-xs font-normal text-gray-500">(Drag)</span>
                    </h4>
                     <div className="space-y-1 max-h-40 overflow-y-auto pr-2">
                        {mockColumns.map(col => ( <div key={col.name} className="p-2 bg-gray-100 text-sm rounded-md border cursor-grab active:cursor-grabbing" draggable onDragStart={(e) => handleDragStart(e, col.name)}>{col.name}</div> ))}
                    </div>
                </div>
                
                 <div className="border bg-white/50 rounded-lg p-3" onDragOver={handleDragOver} onDrop={(e) => handleDrop(e, 'filters')}>
                    <h4 className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2"><ListFilter className="w-4 h-4" /> Filter</h4>
                    <div className="space-y-2 min-h-[50px] bg-gray-50 rounded-md p-2 border-dashed border-2">
                       {filters.length > 0 ? filters.map(filterCol => (
                           <FilterItem key={filterCol.name} column={filterCol} onRemove={() => removeFilter(filterCol.name)} onAdvanced={() => openAdvancedModal(filterCol)} />
                        )) : <p className="text-xs text-gray-400 text-center py-3">Drop columns here</p>}
                    </div>
                </div>

                 <div className="border bg-white/50 rounded-lg p-3" onDragOver={handleDragOver} onDrop={(e) => handleDrop(e, 'values')}>
                    <h4 className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2"><Calculator className="w-4 h-4" /> Values</h4>
                     <div className="space-y-2 min-h-[50px] bg-gray-50 rounded-md p-2 border-dashed border-2">
                        {values.length > 0 ? values.map(value => (
                             <div key={value.col} className="flex items-center gap-2 bg-white p-1 rounded-md border shadow-sm">
                                <select defaultValue={value.agg} className="text-xs font-bold bg-gray-200 p-1 rounded-md border-none focus:ring-0">
                                    <option>SUM</option><option>COUNT</option><option>AVG</option><option>MIN</option><option>MAX</option>
                                </select>
                                <span className="flex-1 text-sm">{value.col}</span>
                                <button onClick={() => removeValue(value.col)} className="text-gray-400 hover:text-red-500"><CloseIcon className="w-4 h-4" /></button>
                            </div>
                        )) : <p className="text-xs text-gray-400 text-center py-3">Drop columns here</p>}
                     </div>
                </div>
            </aside>
            <AdvancedFilterModal 
                isOpen={isAdvancedModalOpen}
                onClose={() => setIsAdvancedModalOpen(false)}
                column={advancedFilterColumn}
                onApply={(config) => console.log('Applying filter', config)}
            />
        </div>
    );
};

export default WebGisViewEditorPage;