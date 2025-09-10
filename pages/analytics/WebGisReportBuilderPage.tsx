import React, { useState, useMemo } from 'react';
import { FileJson, FileText, Shapes, PlusIcon, ViewIcon, EditIcon, DeleteIcon, Download, SearchIcon } from '../../components/icons/Icons';
import { webGisReports, webGisTemplates, allViews } from '../../constants-webgis';
import type { WebGisReport, View } from '../../types';
import WebGisReportDetailPage from './WebGisReportDetailPage';
import WebGisViewEditorPage from './WebGisViewEditorPage';

const StatCard: React.FC<{ title: string; value: string }> = ({ title, value }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <h3 className="text-sm font-medium text-gray-500">{title}</h3>
      <p className="text-3xl font-semibold text-gray-800 mt-2">{value}</p>
    </div>
);

const ViewTypeTag: React.FC<{ type: View['type']}> = ({ type }) => {
    const formatMap = {
        GIS: { icon: <Shapes className="w-4 h-4 text-blue-600" />, color: 'bg-blue-100 text-blue-800' },
        Dashboard: { icon: <FileText className="w-4 h-4 text-purple-600" />, color: 'bg-purple-100 text-purple-800' },
        Combo: { icon: <FileJson className="w-4 h-4 text-green-600" />, color: 'bg-green-100 text-green-800' },
    };
    const { icon, color } = formatMap[type];
    return (
        <span className={`inline-flex items-center gap-2 px-2.5 py-1 text-xs font-medium rounded-full ${color}`}>
            {icon}
            {type}
        </span>
    );
};

const ReportTypeTag: React.FC<{ type: WebGisReport['reportType']}> = ({ type }) => {
    const formatMap = {
        PDF: { icon: <FileText className="w-4 h-4 text-red-600" />, color: 'bg-red-100 text-red-800' },
        Shapefile: { icon: <Shapes className="w-4 h-4 text-blue-600" />, color: 'bg-blue-100 text-blue-800' },
        GeoJSON: { icon: <FileJson className="w-4 h-4 text-green-600" />, color: 'bg-green-100 text-green-800' },
    };
    const { icon, color } = formatMap[type];
    return (
        <span className={`inline-flex items-center gap-2 px-2.5 py-1 text-xs font-medium rounded-full ${color}`}>
            {icon}
            {type}
        </span>
    );
};

const WebGisReportBuilderPage: React.FC = () => {
  const [mode, setMode] = useState<'list' | 'reportDetail' | 'viewEditor'>('list');
  const [selectedReport, setSelectedReport] = useState<WebGisReport | null>(null);
  const [selectedView, setSelectedView] = useState<View | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchTarget, setSearchTarget] = useState<'reports' | 'views'>('reports');

  const filteredReports = useMemo(() => {
    if (searchTarget !== 'reports' || !searchTerm) {
        return webGisReports;
    }
    return webGisReports.filter(report =>
        report.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.owner.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, searchTarget]);

  const filteredViews = useMemo(() => {
    if (searchTarget !== 'views' || !searchTerm) {
        return allViews;
    }
    return allViews.filter(view =>
        view.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        view.reportName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, searchTarget]);


  const handleViewReport = (report: WebGisReport) => {
    setSelectedReport(report);
    setMode('reportDetail');
  };

  const handleEditView = (view: View, report: WebGisReport) => {
    setSelectedReport(report);
    setSelectedView(view);
    setMode('viewEditor');
  };

  const handleBackToList = () => {
    setSelectedReport(null);
    setSelectedView(null);
    setMode('list');
  };

  const handleBackToReportDetail = () => {
     setSelectedView(null);
     setMode('reportDetail');
  }

  if (mode === 'reportDetail' && selectedReport) {
    return <WebGisReportDetailPage report={selectedReport} onBack={handleBackToList} onEditView={(view) => handleEditView(view, selectedReport)} />;
  }
  
  if (mode === 'viewEditor' && selectedView) {
    return <WebGisViewEditorPage view={selectedView} onBack={handleBackToReportDetail} />;
  }

  return (
    <div className="space-y-6">
      {/* Summary Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Total Reports" value={webGisReports.length.toString()} />
        <StatCard title="Total Views" value={allViews.length.toString()} />
        <StatCard title="GIS Views" value={allViews.filter(v => v.type === 'GIS').length.toString()} />
        <StatCard title="Dashboard Views" value={allViews.filter(v => v.type === 'Dashboard').length.toString()} />
      </div>

       {/* Search Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Search Reports & Views</h2>
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="flex items-center space-x-4" role="radiogroup" aria-label="Search target">
            <label className="flex items-center cursor-pointer">
              <input type="radio" name="searchTarget" value="reports" checked={searchTarget === 'reports'} onChange={() => setSearchTarget('reports')} className="h-4 w-4 text-primary focus:ring-primary border-gray-300" />
              <span className="ml-2 text-gray-700">Reports</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input type="radio" name="searchTarget" value="views" checked={searchTarget === 'views'} onChange={() => setSearchTarget('views')} className="h-4 w-4 text-primary focus:ring-primary border-gray-300" />
              <span className="ml-2 text-gray-700">Views</span>
            </label>
          </div>
          <div className="relative flex-grow w-full md:w-auto">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="text"
              placeholder={`Search in ${searchTarget}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>
      </div>

      {/* Report List Section */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="flex justify-between items-center p-6 border-b">
            <h2 className="text-xl font-semibold text-gray-800">Reports</h2>
            <button className="flex items-center gap-2 bg-primary text-secondary font-semibold px-4 py-2 rounded-lg hover:bg-yellow-400 transition-colors">
                <PlusIcon className="w-5 h-5" />
                <span>Create New Report</span>
            </button>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-600">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                        <th className="px-6 py-3">Report Name</th>
                        <th className="px-6 py-3">Report Type</th>
                        <th className="px-6 py-3">Owner</th>
                        <th className="px-6 py-3">Created At</th>
                        <th className="px-6 py-3">View Count</th>
                        <th className="px-6 py-3 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredReports.length > 0 ? filteredReports.map(report => (
                        <tr key={report.id} className="bg-white border-b hover:bg-gray-50">
                            <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{report.name}</td>
                            <td className="px-6 py-4"><ReportTypeTag type={report.reportType} /></td>
                            <td className="px-6 py-4">{report.owner}</td>
                            <td className="px-6 py-4">{report.createdAt}</td>
                            <td className="px-6 py-4">{report.views.length}</td>
                            <td className="px-6 py-4 text-right">
                               <div className="flex justify-end items-center gap-2">
                                    <button onClick={() => handleViewReport(report)} className="p-1 text-gray-500 hover:text-blue-600" title="View Details"><ViewIcon className="w-5 h-5" /></button>
                                    <button onClick={() => handleViewReport(report)} className="p-1 text-gray-500 hover:text-yellow-600" title="Edit Report"><EditIcon className="w-5 h-5" /></button>
                                    <button className="p-1 text-gray-500 hover:text-green-600" title="Download Report"><Download className="w-5 h-5" /></button>
                                    <button className="p-1 text-gray-500 hover:text-red-600" title="Delete Report"><DeleteIcon className="w-5 h-5" /></button>
                                </div>
                            </td>
                        </tr>
                    )) : (
                        <tr>
                            <td colSpan={6} className="text-center py-4 text-gray-500">No reports found.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
      </div>
      
       {/* Views List Section */}
       <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6 border-b">
            <h2 className="text-xl font-semibold text-gray-800">All Views</h2>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-600">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                        <th className="px-6 py-3">View Name</th>
                        <th className="px-6 py-3">View Type</th>
                        <th className="px-6 py-3">Parent Report</th>
                        <th className="px-6 py-3 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredViews.length > 0 ? filteredViews.map(view => (
                        <tr key={view.id} className="bg-white border-b hover:bg-gray-50">
                            <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{view.name}</td>
                            <td className="px-6 py-4"><ViewTypeTag type={view.type} /></td>
                            <td className="px-6 py-4 text-gray-500">{view.reportName}</td>
                            <td className="px-6 py-4 text-right">
                               <div className="flex justify-end items-center gap-2">
                                    <button onClick={() => handleEditView(view, webGisReports.find(r => r.id === view.reportId)!)} className="p-1 text-gray-500 hover:text-yellow-600" title="Edit View">
                                      <EditIcon className="w-5 h-5" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    )) : (
                         <tr>
                            <td colSpan={4} className="text-center py-4 text-gray-500">No views found.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default WebGisReportBuilderPage;