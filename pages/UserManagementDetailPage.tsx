import React, { useState } from 'react';
import type { User, Petani } from '../types';
// FIX: Import 'initialCrudData' instead of 'daftarPetani' and correct data access.
import { initialCrudData } from '../constants';
import { ChevronLeftIcon, PlusIcon, CloseIcon } from '../components/icons/Icons';

interface UserManagementDetailPageProps {
  user: User;
  onBack: () => void;
}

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


const UserManagementDetailPage: React.FC<UserManagementDetailPageProps> = ({ user, onBack }) => {
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  // FIX: Use 'initialCrudData.daftarPetani' and remove incorrect '.data' property access.
  const assignedFarmers = initialCrudData.daftarPetani.filter(farmer => user.assignedFarmerIds.includes(farmer.id));
  const unassignedFarmers = initialCrudData.daftarPetani.filter(farmer => !user.assignedFarmerIds.includes(farmer.id));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">User Details: {user.name}</h2>
        <button onClick={onBack} className="flex items-center gap-2 bg-white text-gray-800 font-semibold px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors border shadow-sm">
          <ChevronLeftIcon className="w-5 h-5" />
          <span>Back to List</span>
        </button>
      </div>

      {/* User Info */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <h4 className="text-sm font-medium text-gray-500 uppercase">User ID</h4>
            <p className="mt-1 text-base text-gray-900">{user.id}</p>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-500 uppercase">Email</h4>
            <p className="mt-1 text-base text-gray-900">{user.email}</p>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-500 uppercase">Role</h4>
            <p className="mt-1 text-base text-gray-900">{user.role}</p>
          </div>
           <div>
            <h4 className="text-sm font-medium text-gray-500 uppercase">Status</h4>
            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{user.status}</span>
          </div>
           <div>
            <h4 className="text-sm font-medium text-gray-500 uppercase">Last Login</h4>
            <p className="mt-1 text-base text-gray-900">{user.lastLogin}</p>
          </div>
        </div>
      </div>
      
      {/* Assigned Farmers */}
      <div className="bg-white rounded-lg shadow-sm">
         <div className="flex justify-between items-center p-6 border-b">
              <h3 className="text-lg font-semibold text-gray-800">Assigned Farmers ({assignedFarmers.length})</h3>
               <button onClick={() => setIsAssignModalOpen(true)} className="flex items-center gap-2 bg-primary text-secondary text-sm font-semibold px-3 py-2 rounded-lg hover:bg-yellow-400 transition-colors">
                  <PlusIcon className="w-4 h-4" />
                  <span>Assign Farmer</span>
              </button>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-600">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                        <th className="px-6 py-3">ID Petani</th>
                        <th className="px-6 py-3">Nama</th>
                        <th className="px-6 py-3">No. Telepon</th>
                        <th className="px-6 py-3">Document Status</th>
                        <th className="px-6 py-3 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {assignedFarmers.map(farmer => (
                         <tr key={farmer.id} className="bg-white border-b hover:bg-gray-50">
                            <td className="px-6 py-4">{farmer.id}</td>
                            <td className="px-6 py-4">{farmer.name}</td>
                            <td className="px-6 py-4">{farmer.phone}</td>
                            <td className="px-6 py-4">
                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${farmer.documentStatus === 'Complete' ? 'bg-blue-100 text-blue-800' : 'bg-gray-200 text-gray-700'}`}>{farmer.documentStatus}</span>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <button className="text-red-600 hover:underline text-xs">Unassign</button>
                            </td>
                         </tr>
                    ))}
                </tbody>
            </table>
            {assignedFarmers.length === 0 && <p className="p-6 text-center text-gray-500">No farmers assigned to this user.</p>}
        </div>
      </div>
       <Modal isOpen={isAssignModalOpen} onClose={() => setIsAssignModalOpen(false)} title="Assign Farmers">
          <div className="space-y-4">
            <p>Select farmers to assign to {user.name}.</p>
            <div className="max-h-80 overflow-y-auto border rounded-lg">
                {unassignedFarmers.map(farmer => (
                    <div key={farmer.id} className="flex items-center justify-between p-3 border-b last:border-b-0">
                       <div>
                            <p className="font-semibold">{farmer.name}</p>
                            <p className="text-xs text-gray-500">{farmer.id}</p>
                       </div>
                       <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" />
                    </div>
                ))}
            </div>
            <div className="flex justify-end gap-2 mt-4">
                 <button type="button" onClick={() => setIsAssignModalOpen(false)} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancel</button>
                 <button type="submit" className="px-4 py-2 bg-primary text-secondary rounded-md hover:bg-yellow-400 font-semibold">Assign Selected</button>
            </div>
          </div>
      </Modal>
    </div>
  );
};

export default UserManagementDetailPage;
