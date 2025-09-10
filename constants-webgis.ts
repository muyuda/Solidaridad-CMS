import type { WebGisReport, WebGisTemplate, View } from './types';

export const webGisReports: WebGisReport[] = [
    {
        id: 'REP-001',
        name: 'Analisis Curah Hujan Jawa Barat Q4 2023',
        owner: 'Admin User',
        createdAt: '2023-12-01',
        reportType: 'PDF',
        views: [
            { id: 'VIEW-01', name: 'Peta Curah Hujan', type: 'GIS', reportId: 'REP-001', reportName: 'Analisis Curah Hujan Jawa Barat Q4 2023' },
            { id: 'VIEW-02', name: 'Dashboard Statistik Hujan', type: 'Dashboard', reportId: 'REP-001', reportName: 'Analisis Curah Hujan Jawa Barat Q4 2023' },
        ]
    },
    {
        id: 'REP-002',
        name: 'Sebaran Lahan Pertanian Sumatra',
        owner: 'Field Officer 1',
        createdAt: '2023-11-25',
        reportType: 'Shapefile',
        views: [
            { id: 'VIEW-03', name: 'Peta Lahan Pertanian', type: 'GIS', reportId: 'REP-002', reportName: 'Sebaran Lahan Pertanian Sumatra' },
        ]
    },
    {
        id: 'REP-003',
        name: 'Laporan Produksi Kopi Nasional',
        owner: 'Field Officer 2',
        createdAt: '2023-11-18',
        reportType: 'GeoJSON',
        views: [
            { id: 'VIEW-04', name: 'Peta & Grafik Produksi', type: 'Combo', reportId: 'REP-003', reportName: 'Laporan Produksi Kopi Nasional' },
            { id: 'VIEW-05', name: 'Dashboard Produksi Kopi', type: 'Dashboard', reportId: 'REP-003', reportName: 'Laporan Produksi Kopi Nasional' },
        ]
    },
];

export const allViews: View[] = webGisReports.flatMap(report => report.views);

export const webGisTemplates: WebGisTemplate[] = [
    {
        id: 'TPL-01',
        name: 'Laporan Curah Hujan Bulanan',
        description: 'Template untuk menghasilkan laporan PDF bulanan mengenai curah hujan di suatu provinsi.',
    },
    {
        id: 'TPL-02',
        name: 'Peta Penggunaan Lahan',
        description: 'Ekspor data penggunaan lahan dalam format Shapefile untuk analisis lebih lanjut di software GIS.',
    },
    {
        id: 'TPL-03',
        name: 'Analisis Kesuburan Tanah',
        description: 'Template laporan yang menggabungkan data pH, nitrogen, dan fosfor untuk evaluasi kesuburan tanah.',
    }
];

// Enhanced Mock Data for WebGIS Editor
export interface ColumnDefinition {
    name: string;
    type: 'varchar' | 'number' | 'geometry' | 'id';
    categories?: string[];
}

export const mockColumns: ColumnDefinition[] = [
    { name: 'ID', type: 'id' },
    { name: 'SHP', type: 'geometry' },
    { name: 'Nama_Petani', type: 'varchar' },
    { name: 'NIK', type: 'id' },
    { name: 'Jenis_Kelamin', type: 'varchar', categories: ['Laki-laki', 'Perempuan'] },
    { name: 'Jumlah_Persil', type: 'number' },
    { name: 'Luas_Lahan', type: 'number' },
    { name: 'Status_Kepemilikan', type: 'varchar', categories: ['Milik Sendiri', 'Sewa', 'Bagi Hasil'] }
];

export const mockDataSources: string[] = ['Data Petani Jawa Barat', 'Data Produksi Nasional', 'Data Lahan Terverifikasi'];
