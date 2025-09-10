
import React, { useState } from 'react';
import type { Page, NavSection } from '../types';
import { 
    DashboardIcon,
    AppContentIcon,
    AnalyticsIcon,
    MasterDataIcon,
    AccountIcon,
    ChevronDownIcon,
    ChevronRightIcon,
    IconKebun,
    IconProduksi,
    IconPenjualan,
    IconStok,
    IconPerawatan,
    IconAnalisis,
    IconKelompokTani,
    IconELearning,
    IconWebGis,
    IconProduk,
    IconAlat,
    IconPupuk,
    IconPetani,
    IconUserManagement,
    IconRoleManagement,
    IconExternalData,
    ChevronsLeft,
} from './icons/Icons';

interface SidebarProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
  isMinimized: boolean;
  onToggle: () => void;
}

const NAV_SECTIONS: NavSection[] = [
  {
    title: 'Dashboard',
    pages: [{ id: 'dashboard', title: 'Dashboard', component: 'Dashboard', icon: DashboardIcon }],
  },
  {
    title: 'App Content',
    pages: [
      { id: 'informasi-kebun', title: 'Informasi Kebun', component: 'CrudInformasiKebun', icon: IconKebun },
      { id: 'informasi-produksi', title: 'Informasi Produksi', component: 'CrudInformasiProduksi', icon: IconProduksi },
      { id: 'informasi-penjualan', title: 'Informasi Penjualan', component: 'CrudInformasiPenjualan', icon: IconPenjualan },
      { id: 'informasi-stok', title: 'Informasi Stok', component: 'CrudInformasiStok', icon: IconStok },
      { id: 'informasi-perawatan', title: 'Informasi Perawatan', component: 'CrudInformasiPerawatan', icon: IconPerawatan },
      { id: 'analisis-rekomendasi', title: 'Analisis dan Rekomendasi', component: 'CrudAnalisisRekomendasi', icon: IconAnalisis },
      { id: 'data-kelompok-tani', title: 'Data Kelompok Tani', component: 'CrudDataKelompokTani', icon: IconKelompokTani },
      { id: 'e-learning', title: 'E-Learning', component: 'CrudELearning', icon: IconELearning },
    ],
  },
  {
    title: 'Analytics',
    pages: [{ id: 'webgis-report-builder', title: 'WebGis Report Builder', component: 'WebGisReportBuilder', icon: IconWebGis }],
  },
  {
    title: 'Master Data',
    pages: [
      { id: 'master-data-produk', title: 'Master Data Produk', component: 'CrudMasterProduk', icon: IconProduk },
      { id: 'master-data-alat', title: 'Master Data Alat Perawatan', component: 'CrudMasterAlat', icon: IconAlat },
      { id: 'master-data-pupuk', title: 'Master Data Pupuk', component: 'CrudMasterPupuk', icon: IconPupuk },
    ],
  },
  {
    title: 'External Data',
    pages: [{ id: 'external-data', title: 'External Data', component: 'ExternalData', icon: IconExternalData }],
  },
  {
    title: 'Account & User Management',
    pages: [
      { id: 'daftar-petani', title: 'Daftar Petani', component: 'CrudDaftarPetani', icon: IconPetani },
      { id: 'user-management', title: 'User Management', component: 'CrudUserManagement', icon: IconUserManagement },
      { id: 'role-management', title: 'Role Management', component: 'CrudRoleManagement', icon: IconRoleManagement },
    ],
  },
];

const sectionIcons: { [key: string]: React.ComponentType<{ className?: string }> } = {
  'Dashboard': DashboardIcon,
  'App Content': AppContentIcon,
  'Analytics': AnalyticsIcon,
  'Master Data': MasterDataIcon,
  'External Data': IconExternalData,
  'Account & User Management': AccountIcon,
};


const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage, isMinimized, onToggle }) => {
  const [openSections, setOpenSections] = useState<string[]>(['Dashboard', 'App Content', 'Master Data', 'External Data', 'Account & User Management']);

  const toggleSection = (title: string) => {
    setOpenSections(prev => 
      prev.includes(title) ? prev.filter(t => t !== title) : [...prev, title]
    );
  };
  
  const NavLink: React.FC<{ page: Page }> = ({ page }) => {
    const isActive = activePage.id === page.id;
    const Icon = page.icon;
    return (
      <a
        href="#"
        title={isMinimized ? page.title : undefined}
        onClick={(e) => {
          e.preventDefault();
          setActivePage(page);
        }}
        className={`flex items-center p-2 text-sm rounded-lg transition-colors duration-200 ${
          isActive
            ? 'bg-primary text-secondary font-bold'
            : 'text-gray-600 hover:bg-gray-100'
        } ${isMinimized ? 'justify-center' : ''}`}
      >
        {Icon && <Icon className={`w-5 h-5 flex-shrink-0 ${!isMinimized ? 'mr-3' : ''}`} />}
        {!isMinimized && <span>{page.title}</span>}
      </a>
    );
  };
  
  return (
    <aside className={`bg-white text-gray-700 flex-shrink-0 flex flex-col border-r border-gray-200 transition-all duration-300 ${isMinimized ? 'w-20' : 'w-64'}`}>
        <div className="h-16 flex items-center justify-center text-2xl font-bold text-primary border-b border-gray-200 px-2 text-center whitespace-nowrap">
            {isMinimized ? 'S-CMS' : 'Solidaridad CMS'}
        </div>
        <nav className={`flex-1 overflow-y-auto ${isMinimized ? 'p-2' : 'p-4'}`}>
            {NAV_SECTIONS.map((section) => {
                const SectionIcon = sectionIcons[section.title];
                const isSectionOpen = openSections.includes(section.title);

                return (
                    <div key={section.title} className="mb-4">
                        {section.pages.length > 1 ? (
                            <>
                                <button
                                    onClick={() => toggleSection(section.title)}
                                    className="w-full flex justify-between items-center text-left text-xs uppercase font-semibold text-gray-500 p-2 rounded-lg hover:bg-gray-100 disabled:cursor-default"
                                    disabled={isMinimized}
                                    title={isMinimized ? section.title : ''}
                                >
                                    <span className={`flex items-center ${isMinimized ? 'w-full justify-center' : ''}`}>
                                        {SectionIcon && <SectionIcon className="w-5 h-5 flex-shrink-0" />}
                                        {!isMinimized && <span className="ml-2">{section.title}</span>}
                                    </span>
                                    {!isMinimized && (isSectionOpen ? <ChevronDownIcon className="w-4 h-4" /> : <ChevronRightIcon className="w-4 h-4" />)}
                                </button>
                                
                                <div className={`${!isMinimized && !isSectionOpen ? 'hidden' : ''}`}>
                                    <ul className={`space-y-1 ${!isMinimized ? 'mt-2 pl-2 border-l border-gray-200' : 'mt-1'}`}>
                                        {section.pages.map((page) => (
                                            <li key={page.id}><NavLink page={page} /></li>
                                        ))}
                                    </ul>
                                </div>
                            </>
                        ) : (
                            <ul className="space-y-1">
                                {section.pages.map((page) => (
                                    <li key={page.id}><NavLink page={page} /></li>
                                ))}
                            </ul>
                        )}
                    </div>
                );
            })}
        </nav>
        <div className="p-4 border-t border-gray-200">
            <button
                onClick={onToggle}
                className={`w-full flex items-center p-2 rounded-lg hover:bg-gray-100 text-gray-600 ${isMinimized ? 'justify-center' : ''}`}
                title={isMinimized ? "Expand" : "Collapse"}
            >
                <ChevronsLeft className={`w-5 h-5 transition-transform duration-300 ${isMinimized ? 'rotate-180' : ''}`} />
                {!isMinimized && <span className="ml-3 text-sm font-semibold">Collapse</span>}
            </button>
        </div>
    </aside>
  );
};

export default Sidebar;
