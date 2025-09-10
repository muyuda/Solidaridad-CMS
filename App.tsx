
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardPage from './pages/DashboardPage';
import CrudPage from './components/CrudPage';
import DetailPage from './components/DetailPage';
import EditPage from './components/EditPage';
import WebGisReportBuilderPage from './pages/analytics/WebGisReportBuilderPage';
import ExternalDataPage from './pages/ExternalDataPage';
import ELearningDetailPage from './pages/ELearningDetailPage';
import UserManagementDetailPage from './pages/UserManagementDetailPage';
import { initialCrudData, crudPageConfig } from './constants';
import type { Page, CrudPageProps, ToastMessage } from './types';
import ToastContainer from './components/Toast';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>({
    id: 'dashboard',
    title: 'Dashboard',
    component: 'Dashboard',
  });

  const [allData, setAllData] = useState(initialCrudData);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isSidebarMinimized, setIsSidebarMinimized] = useState(false);

  const [viewState, setViewState] = useState<{
    mode: 'list' | 'detail' | 'edit';
    item?: any;
    pageProps?: CrudPageProps<any>;
  }>({ mode: 'list' });

  const addToast = (message: string, type: ToastMessage['type'] = 'success', onConfirm?: () => void) => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, message, type, onConfirm }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };
  
  const handleViewItem = (item: any, pageProps: CrudPageProps<any>) => {
    setViewState({ mode: 'detail', item, pageProps });
  };

  const handleEditItem = (item: any, pageProps: CrudPageProps<any>) => {
    setViewState({ mode: 'edit', item, pageProps });
  };

  const handleBackToList = () => {
    setViewState({ mode: 'list', item: undefined, pageProps: undefined });
  };
  
  const changeActivePage = (page: Page) => {
    setActivePage(page);
    handleBackToList(); // Reset to list view when changing pages
  }

  // --- CRUD Handlers ---
  const handleAddItem = (dataKey: keyof typeof allData, newItem: any) => {
    const newId = `${dataKey.slice(0, 3).toUpperCase()}${Date.now() % 10000}`;
    setAllData(prev => ({
      ...prev,
      [dataKey]: [{ ...newItem, id: newId }, ...prev[dataKey]]
    }));
    addToast('Item added successfully!');
  };

  const handleUpdateItem = (dataKey: keyof typeof allData, updatedItem: any) => {
    setAllData(prev => ({
      ...prev,
      [dataKey]: prev[dataKey].map(item => item.id === updatedItem.id ? updatedItem : item)
    }));
    handleBackToList();
    addToast('Item updated successfully!');
  };

  const handleDeleteItem = (dataKey: keyof typeof allData, itemId: string) => {
     addToast(
      'Are you sure you want to delete this item?',
      'confirmation',
      () => {
        setAllData(prev => ({
          ...prev,
          [dataKey]: prev[dataKey].filter(item => item.id !== itemId)
        }));
        addToast('Item deleted successfully.');
      }
    );
  };
  
  const handleVerifyKebun = (itemId: string) => {
    setAllData(prev => ({
      ...prev,
      informasiKebun: prev.informasiKebun.map(kebun => 
        kebun.id === itemId ? { ...kebun, status: 'Verified' } : kebun
      )
    }));
    addToast('Kebun has been verified!', 'success');
  };
  // ----------------------


  const renderCurrentView = () => {
    if (viewState.mode === 'detail' && viewState.item && viewState.pageProps) {
       switch (viewState.pageProps.title) {
        case 'E-Learning':
          return <ELearningDetailPage item={viewState.item} onBack={handleBackToList} />;
        case 'User Management':
          return <UserManagementDetailPage user={viewState.item} onBack={handleBackToList} />;
        default:
          return <DetailPage item={viewState.item} pageProps={viewState.pageProps} onBack={handleBackToList} />;
      }
    }
    
    if (viewState.mode === 'edit' && viewState.item && viewState.pageProps) {
       const dataKey = Object.keys(crudPageConfig).find(
        key => crudPageConfig[key as keyof typeof crudPageConfig].title === viewState.pageProps!.title
      ) as keyof typeof allData;
      return <EditPage 
        item={viewState.item} 
        pageProps={viewState.pageProps} 
        onBack={handleBackToList} 
        onUpdateItem={(updatedItem) => handleUpdateItem(dataKey, updatedItem)}
      />;
    }

    const componentName = activePage.component;
    const dataKey = componentName.replace('Crud', '').charAt(0).toLowerCase() + componentName.replace('Crud', '').slice(1);
    const pageConfig = crudPageConfig[dataKey as keyof typeof crudPageConfig];

    if (pageConfig && allData[dataKey as keyof typeof allData]) {
      const props = {
        ...pageConfig,
        data: allData[dataKey as keyof typeof allData],
      };
      // FIX: Cast props to 'any' to resolve complex generic type issue.
      // TypeScript cannot infer a single generic type 'T' for CrudPage
      // because 'props' is a union of different CrudPageProps types
      // (e.g., CrudPageProps<Kebun> | CrudPageProps<Produksi>).
      return <CrudPage 
        {...props as any}
        onViewItem={(item) => handleViewItem(item, props as any)}
        onEditItem={(item) => handleEditItem(item, props as any)}
        onAddItem={(newItem) => handleAddItem(dataKey as keyof typeof allData, newItem)}
        onDeleteItem={(itemId) => handleDeleteItem(dataKey as keyof typeof allData, itemId)}
        onVerifyItem={handleVerifyKebun}
      />;
    }

    switch (componentName) {
      case 'Dashboard':
        return <DashboardPage />;
      case 'WebGisReportBuilder':
        return <WebGisReportBuilderPage />;
      case 'ExternalData':
        return <ExternalDataPage />;
      default:
        return <DashboardPage />;
    }
  };

  const getHeaderTitle = () => {
    switch(viewState.mode) {
      case 'detail':
        return `View Details: ${viewState.pageProps?.title || ''}`;
      case 'edit':
        return `Edit: ${viewState.pageProps?.title || ''}`;
      default:
        return activePage.title;
    }
  }

  return (
    <div className="flex h-screen bg-gray-100 text-gray-800">
      <Sidebar 
        activePage={activePage} 
        setActivePage={changeActivePage} 
        isMinimized={isSidebarMinimized}
        onToggle={() => setIsSidebarMinimized(p => !p)}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={getHeaderTitle()} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
          {renderCurrentView()}
        </main>
      </div>
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default App;
