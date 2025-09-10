import React from 'react';
import type { WebGisReport, View } from '../../types';
import { ChevronLeftIcon, PlusIcon, EditIcon, DeleteIcon, Shapes, FileText, FileJson } from '../../components/icons/Icons';

interface WebGisReportDetailPageProps {
    report: WebGisReport;
    onBack: () => void;
    onEditView: (view: View) => void;
}

const ViewTypeTag: React.FC<{ type: View['type']}> = ({ type }) => {
    const formatMap = {
        GIS: { icon: <Shapes className="w-4 h-4 text-blue-600" />, color: 'bg-blue-100 text-blue-800' },
        Dashboard: { icon: <FileText className="w-4 h-4 text-red-600" />, color: 'bg-red-100 text-red-800' },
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

const WebGisReportDetailPage: React.FC<WebGisReportDetailPageProps> = ({ report, onBack, onEditView }) => {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">{report.name}</h2>
                    <p className="text-sm text-gray-500">Owner: {report.owner} | Created: {report.createdAt}</p>
                </div>
                <button onClick={onBack} className="flex items-center gap-2 bg-white text-gray-800 font-semibold px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors border shadow-sm">
                    <ChevronLeftIcon className="w-5 h-5" />
                    <span>Back to Reports List</span>
                </button>
            </div>

            <div className="bg-white rounded-lg shadow-sm">
                <div className="flex justify-between items-center p-6 border-b">
                    <h2 className="text-xl font-semibold text-gray-800">Views in this Report ({report.views.length})</h2>
                    <button className="flex items-center gap-2 bg-primary text-secondary font-semibold px-4 py-2 rounded-lg hover:bg-yellow-400 transition-colors">
                        <PlusIcon className="w-5 h-5" />
                        <span>Add New View</span>
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-600">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                            <tr>
                                <th className="px-6 py-3">View Name</th>
                                <th className="px-6 py-3">View Type</th>
                                <th className="px-6 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {report.views.map(view => (
                                <tr key={view.id} className="bg-white border-b hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{view.name}</td>
                                    <td className="px-6 py-4"><ViewTypeTag type={view.type} /></td>
                                    <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end items-center gap-2">
                                        <button onClick={() => onEditView(view)} className="p-1 text-gray-500 hover:text-yellow-600" title="Edit View"><EditIcon className="w-5 h-5" /></button>
                                        <button className="p-1 text-gray-500 hover:text-red-600" title="Delete View"><DeleteIcon className="w-5 h-5" /></button>
                                    </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                     {report.views.length === 0 && <p className="p-6 text-center text-gray-500">No views have been created for this report yet.</p>}
                </div>
            </div>
        </div>
    );
};

export default WebGisReportDetailPage;