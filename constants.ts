import React from 'react';
import type { CrudPageProps, Dataset, Kebun, Petani, User, Role, ELearning } from './types';

// Mock data interfaces (re-declared for clarity, but types.ts is the source of truth)
interface Produksi { id: string; kebun: string; product: string; quantity: number; date: string; quality: 'Premium' | 'Standard' | 'Low'; }
interface Penjualan { id: string; product: string; quantity: number; price: number; date: string; buyer: string; status: 'Completed' | 'Pending' | 'Cancelled'; }
interface Stok { id: string; product: string; quantity: number; warehouse: string; lastUpdate: string; }
interface Perawatan { id: string; kebun: string; type: 'Fertilizing' | 'Pest Control' | 'Watering'; date: string; responsible: string; }
interface Analisis { id: string; kebun: string; type: 'Soil' | 'Weather' | 'Pest'; result: string; recommendation: string; date: string; }
interface KelompokTani { id: string; name: string; leader: string; members: number; location: string; }
interface Produk { id: string; name: string; category: string; sku: string; price: number; status: 'Available' | 'Out of Stock'; }
interface Alat { id: string; name: string; type: string; quantity: number; condition: 'Good' | 'Needs Repair' | 'Broken'; }
interface Pupuk { id: string; name: string; type: 'Organic' | 'Inorganic'; stock: number; unit: string; }

// Initial Data for State Management
export const initialCrudData = {
  informasiKebun: Array.from({ length: 25 }, (_, i) => ({
    id: `KBN${1001 + i}`,
    name: `Kebun Sejahtera ${i + 1}`,
    location: 'Jawa Barat',
    area: 10 + i,
    polygon: `Polygon-${i+1}`,
    coordinate: `-6.2${i}, 106.8${i}`,
    status: i % 4 === 0 ? 'Pending Verification' : 'Verified',
    owner: `Petani ${101 + i}`
  })) as Kebun[],
  informasiProduksi: Array.from({ length: 30 }, (_, i) => ({ id: `PROD${2001 + i}`, kebun: `Kebun Sejahtera ${i + 1}`, product: 'Kopi Arabika', quantity: 5 + i, date: `2023-10-${i + 1}`, quality: i % 4 === 0 ? 'Premium' : 'Standard' })) as Produksi[],
  informasiPenjualan: Array.from({ length: 40 }, (_, i) => ({ id: `SALE${3001 + i}`, product: 'Kopi Arabika', quantity: 2 + i, price: (2 + i) * 50, date: `2023-11-${i + 1}`, buyer: `Buyer Corp ${i + 1}`, status: i % 5 === 0 ? 'Cancelled' : i % 2 === 0 ? 'Completed' : 'Pending' })) as Penjualan[],
  informasiStok: Array.from({ length: 15 }, (_, i) => ({ id: `STK${4001 + i}`, product: 'Kopi Robusta', quantity: 50 - i * 2, warehouse: `Gudang Utama ${i % 3 + 1}`, lastUpdate: `2023-12-${i + 1}` })) as Stok[],
  informasiPerawatan: Array.from({ length: 20 }, (_, i) => ({ id: `PRW${5001 + i}`, kebun: `Kebun Subur ${i % 5 + 1}`, type: i % 3 === 0 ? 'Fertilizing' : i % 3 === 1 ? 'Pest Control' : 'Watering', date: `2023-12-${i + 1}`, responsible: `Tim ${i % 4 + 1}` })) as Perawatan[],
  analisisRekomendasi: Array.from({ length: 10 }, (_, i) => ({ id: `ANL${6001 + i}`, kebun: `Kebun Maju ${i + 1}`, type: i % 3 === 0 ? 'Soil' : 'Weather', result: 'pH: 6.5, N: High', recommendation: 'Kurangi pupuk Nitrogen', date: `2023-11-${i + 5}` })) as Analisis[],
  dataKelompokTani: Array.from({ length: 12 }, (_, i) => ({ id: `KT${7001 + i}`, name: `Tani Makmur ${i + 1}`, leader: `Bapak ${i + 1}`, members: 15 + i * 2, location: 'Jawa Tengah' })) as KelompokTani[],
  eLearning: Array.from({ length: 18 }, (_, i) => ({
        id: `EL${8001 + i}`,
        title: `Teknik Budidaya Modern ${i + 1}`,
        category: i % 3 === 0 ? 'Cultivation' : 'Business',
        duration: `${30 + i * 5} Menit`,
        level: i % 3 === 0 ? 'Beginner' : 'Intermediate',
        description: `Deskripsi mendalam tentang teknik budidaya modern ke-${i + 1}, mencakup praktik terbaik dan inovasi terbaru di bidang pertanian.`,
        materials: [
            { id: `M${i}01`, type: 'youtube', title: 'Video Pengantar', content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
            { id: `M${i}02`, type: 'pdf', title: 'Modul 1: Persiapan Lahan', content: '/path/to/module1.pdf' },
            { id: `M${i}03`, type: 'text', title: 'Ringkasan Penting', content: 'Ini adalah ringkasan poin-poin kunci dari modul persiapan lahan.' },
            { id: `M${i}04`, type: 'video', title: 'Studi Kasus Video', content: '/path/to/case-study.mp4' },
        ],
        quiz: [
            { id: `Q${i}01`, type: 'single-selection', question: 'Apa langkah pertama dalam persiapan lahan?', options: ['Pembajakan', 'Pemupukan', 'Pengairan', 'Analisis Tanah'], answer: 'Analisis Tanah', points: 10 },
            { id: `Q${i}02`, type: 'multiple-choice', question: 'Pilih dua jenis pupuk organik.', options: ['Urea', 'Kompos', 'Pupuk Kandang', 'NPK'], answer: ['Kompos', 'Pupuk Kandang'], points: 15 },
            { id: `Q${i}03`, type: 'descriptive', question: 'Jelaskan pentingnya irigasi tetes!', answer: 'Irigasi tetes penting untuk efisiensi air...', points: 25 },
        ]
    })) as ELearning[],
  masterProduk: Array.from({ length: 22 }, (_, i) => ({ id: `P${9001 + i}`, name: `Kopi ${i % 2 === 0 ? 'Arabika' : 'Robusta'} Gayo`, category: 'Biji Kopi', sku: `SKU-COF-${1001 + i}`, price: 150000 + i * 1000, status: i % 5 === 0 ? 'Out of Stock' : 'Available' })) as Produk[],
  masterAlat: Array.from({ length: 15 }, (_, i) => ({ id: `A${10001 + i}`, name: `Traktor ${i + 1}`, type: 'Mesin Berat', quantity: 2 + i % 3, condition: i % 4 === 0 ? 'Needs Repair' : 'Good' })) as Alat[],
  masterPupuk: Array.from({ length: 8 }, (_, i) => ({ id: `F${11001 + i}`, name: `Pupuk NPK ${i + 1}`, type: i % 2 === 0 ? 'Inorganic' : 'Organic', stock: 100 + i * 10, unit: 'Kg' })) as Pupuk[],
  daftarPetani: Array.from({ length: 50 }, (_, i) => ({
      id: `FARM${12001 + i}`,
      name: `Petani ${i + 1}`,
      phone: `081234567${800 + i}`,
      address: `Desa Makmur No. ${i + 1}`,
      joinDate: `2022-01-${i + 1}`,
      status: i % 10 === 0 ? 'Inactive' : 'Active',
      documentStatus: i % 3 === 0 ? 'Incomplete' : 'Complete'
    })) as Petani[],
  userManagement: Array.from({ length: 10 }, (_, i) => ({
      id: `USR${13001 + i}`,
      name: `User ${i + 1}`,
      email: `user${i+1}@farmcms.com`,
      role: i === 0 ? 'SuperAdmin' : (i < 5 ? 'Field Officer' : 'Farmers'),
      lastLogin: `2023-12-10 10:0${i}:00`,
      status: i === 9 ? 'Inactive' : 'Active',
      assignedFarmerIds: i < 5 ? [`FARM${12001 + i}`, `FARM${12002 + i}`, `FARM${12003 + i}`] : []
    })) as User[],
  roleManagement: [
        { id: 'R001', name: 'SuperAdmin', userCount: 1, permissions: ['Create', 'Read', 'Update', 'Delete', 'Manage Users', 'Manage Roles'] },
        { id: 'R002', name: 'Field Officer', userCount: 4, permissions: ['Create', 'Read', 'Update', 'Verify Kebun'] },
        { id: 'R003', name: 'Farmers', userCount: 5, permissions: ['Read', 'Submit Data'] },
    ] as Role[],
};

// Static Page Configuration (without data)
type Config<T> = Omit<CrudPageProps<T>, 'data'>;

export const crudPageConfig = {
  informasiKebun: {
    title: 'Informasi Kebun',
    columns: [
      { header: 'ID', accessor: 'id' }, { header: 'Nama Kebun', accessor: 'name' }, { header: 'Lokasi', accessor: 'location' },
      { header: 'Polygon', accessor: 'polygon' }, { header: 'Coordinate', accessor: 'coordinate' },
      { header: 'Status', accessor: 'status', render: (item) => React.createElement('span', { className: `px-2 py-1 text-xs font-semibold rounded-full ${item.status === 'Verified' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}` }, item.status) },
    ],
    searchableFields: ['name', 'location', 'owner'],
    filterableFields: [{ field: 'status', label: 'Status', options: ['Verified', 'Pending Verification'] }]
  } as Config<Kebun>,
  informasiProduksi: {
    title: 'Informasi Produksi',
    columns: [
      { header: 'ID Produksi', accessor: 'id' }, { header: 'Kebun', accessor: 'kebun' }, { header: 'Produk', accessor: 'product' },
      { header: 'Jumlah (Ton)', accessor: 'quantity' }, { header: 'Tanggal Panen', accessor: 'date' },
      { header: 'Kualitas', accessor: 'quality', render: (item) => React.createElement('span', { className: `px-2 py-1 text-xs font-semibold rounded-full ${item.quality === 'Premium' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-200 text-gray-800'}` }, item.quality) },
    ],
    searchableFields: ['kebun', 'product'],
    filterableFields: [{ field: 'quality', label: 'Kualitas', options: ['Premium', 'Standard', 'Low'] }]
  } as Config<Produksi>,
  informasiPenjualan: {
    title: 'Informasi Penjualan',
    columns: [
      { header: 'ID Penjualan', accessor: 'id' }, { header: 'Produk', accessor: 'product' }, { header: 'Jumlah (Ton)', accessor: 'quantity' },
      { header: 'Harga (Juta Rp)', accessor: 'price' }, { header: 'Tanggal', accessor: 'date' }, { header: 'Pembeli', accessor: 'buyer' },
      { header: 'Status', accessor: 'status', render: (item) => React.createElement('span', { className: `px-2 py-1 text-xs font-semibold rounded-full ${item.status === 'Completed' ? 'bg-green-100 text-green-800' : item.status === 'Pending' ? 'bg-blue-100 text-blue-800' : 'bg-red-100 text-red-800'}` }, item.status) },
    ],
    searchableFields: ['product', 'buyer'],
    filterableFields: [{ field: 'status', label: 'Status', options: ['Completed', 'Pending', 'Cancelled'] }]
  } as Config<Penjualan>,
  informasiStok: {
    title: 'Informasi Stok',
    columns: [ { header: 'ID Stok', accessor: 'id' }, { header: 'Produk', accessor: 'product' }, { header: 'Jumlah (Ton)', accessor: 'quantity' }, { header: 'Gudang', accessor: 'warehouse' }, { header: 'Update Terakhir', accessor: 'lastUpdate' }, ],
    searchableFields: ['product', 'warehouse'],
    filterableFields: []
  } as Config<Stok>,
  informasiPerawatan: {
    title: 'Informasi Perawatan',
    columns: [ { header: 'ID Perawatan', accessor: 'id' }, { header: 'Kebun', accessor: 'kebun' }, { header: 'Jenis Perawatan', accessor: 'type' }, { header: 'Tanggal', accessor: 'date' }, { header: 'Penanggung Jawab', accessor: 'responsible' }, ],
    searchableFields: ['kebun', 'responsible'],
    filterableFields: [{ field: 'type', label: 'Jenis Perawatan', options: ['Fertilizing', 'Pest Control', 'Watering'] }]
  } as Config<Perawatan>,
  analisisRekomendasi: {
    title: 'Analisis dan Rekomendasi Kebun',
    columns: [ { header: 'ID Analisis', accessor: 'id' }, { header: 'Kebun', accessor: 'kebun' }, { header: 'Jenis Analisis', accessor: 'type' }, { header: 'Hasil', accessor: 'result' }, { header: 'Rekomendasi', accessor: 'recommendation' }, { header: 'Tanggal', accessor: 'date' }, ],
    searchableFields: ['kebun', 'type'],
    filterableFields: [{ field: 'type', label: 'Jenis Analisis', options: ['Soil', 'Weather', 'Pest'] }]
  } as Config<Analisis>,
  dataKelompokTani: {
    title: 'Data Kelompok Tani',
    columns: [ { header: 'ID', accessor: 'id' }, { header: 'Nama Kelompok', accessor: 'name' }, { header: 'Ketua', accessor: 'leader' }, { header: 'Jumlah Anggota', accessor: 'members' }, { header: 'Lokasi', accessor: 'location' }, ],
    searchableFields: ['name', 'leader', 'location'],
    filterableFields: []
  } as Config<KelompokTani>,
  eLearning: {
    title: 'E-Learning',
    columns: [ { header: 'ID', accessor: 'id' }, { header: 'Judul Materi', accessor: 'title' }, { header: 'Kategori', accessor: 'category' }, { header: 'Durasi', accessor: 'duration' }, { header: 'Level', accessor: 'level' }, ],
    searchableFields: ['title', 'category'],
    filterableFields: [{ field: 'level', label: 'Level', options: ['Beginner', 'Intermediate', 'Advanced'] }]
  } as Config<ELearning>,
  masterProduk: {
    title: 'Master Data Produk',
    columns: [
      { header: 'ID Produk', accessor: 'id' }, { header: 'Nama Produk', accessor: 'name' }, { header: 'Kategori', accessor: 'category' },
      { header: 'SKU', accessor: 'sku' }, { header: 'Harga (Rp)', accessor: 'price' },
      { header: 'Status', accessor: 'status', render: (item) => React.createElement('span', { className: `px-2 py-1 text-xs font-semibold rounded-full ${item.status === 'Available' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}` }, item.status) },
    ],
    searchableFields: ['name', 'sku', 'category'],
    filterableFields: [{ field: 'status', label: 'Status', options: ['Available', 'Out of Stock'] }]
  } as Config<Produk>,
  masterAlat: {
    title: 'Master Data Alat Perawatan',
    columns: [
      { header: 'ID Alat', accessor: 'id' }, { header: 'Nama Alat', accessor: 'name' }, { header: 'Jenis', accessor: 'type' },
      { header: 'Jumlah', accessor: 'quantity' },
      { header: 'Kondisi', accessor: 'condition', render: (item) => React.createElement('span', { className: `px-2 py-1 text-xs font-semibold rounded-full ${item.condition === 'Good' ? 'bg-green-100 text-green-800' : item.condition === 'Needs Repair' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}` }, item.condition) },
    ],
    searchableFields: ['name', 'type'],
    filterableFields: [{ field: 'condition', label: 'Kondisi', options: ['Good', 'Needs Repair', 'Broken'] }]
  } as Config<Alat>,
  masterPupuk: {
    title: 'Master Data Pupuk',
    columns: [ { header: 'ID Pupuk', accessor: 'id' }, { header: 'Nama Pupuk', accessor: 'name' }, { header: 'Jenis', accessor: 'type' }, { header: 'Stok', accessor: 'stock' }, { header: 'Satuan', accessor: 'unit' }, ],
    searchableFields: ['name'],
    filterableFields: [{ field: 'type', label: 'Jenis', options: ['Organic', 'Inorganic'] }]
  } as Config<Pupuk>,
  daftarPetani: {
    title: 'Daftar Petani',
    columns: [
      { header: 'ID Petani', accessor: 'id' }, { header: 'Nama', accessor: 'name' }, { header: 'No. Telepon', accessor: 'phone' },
      { header: 'Document Status', accessor: 'documentStatus', render: (item) => React.createElement('span', { className: `px-2 py-1 text-xs font-semibold rounded-full ${item.documentStatus === 'Complete' ? 'bg-blue-100 text-blue-800' : 'bg-gray-200 text-gray-700'}` }, item.documentStatus) },
      { header: 'Status', accessor: 'status', render: (item) => React.createElement('span', { className: `px-2 py-1 text-xs font-semibold rounded-full ${item.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}` }, item.status) },
    ],
    searchableFields: ['name', 'phone', 'address'],
    filterableFields: [
      { field: 'status', label: 'Status', options: ['Active', 'Inactive'] },
      { field: 'documentStatus', label: 'Document Status', options: ['Complete', 'Incomplete'] },
    ]
  } as Config<Petani>,
  userManagement: {
    title: 'User Management',
    columns: [
      { header: 'ID User', accessor: 'id' }, { header: 'Nama', accessor: 'name' }, { header: 'Email', accessor: 'email' },
      { header: 'Role', accessor: 'role' },
      { header: 'Status', accessor: 'status', render: (item) => React.createElement('span', { className: `px-2 py-1 text-xs font-semibold rounded-full ${item.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}` }, item.status) },
    ],
    searchableFields: ['name', 'email'],
    filterableFields: [
      { field: 'role', label: 'Role', options: ['SuperAdmin', 'Field Officer', 'Farmers'] },
      { field: 'status', label: 'Status', options: ['Active', 'Inactive'] }
    ]
  } as Config<User>,
  roleManagement: {
    title: 'Role Management',
    columns: [
      { header: 'ID Role', accessor: 'id' }, { header: 'Nama Role', accessor: 'name' }, { header: 'Jumlah User', accessor: 'userCount' },
      { header: 'Permissions', accessor: 'permissions', render: (item) => React.createElement('div', { className: "flex flex-wrap gap-1" }, item.permissions.map(p => React.createElement('span', { key: p, className: "bg-gray-200 text-gray-700 px-2 py-1 text-xs rounded" }, p))) },
    ],
    searchableFields: ['name'],
    filterableFields: []
  } as Config<Role>,
};


// External Data Mock Data
export const externalDatasets: Dataset[] = [
    {
        id: 'DATASET-001',
        name: 'Curah Hujan Tahunan 2023',
        fileType: 'CSV',
        size: '1.2 MB',
        rowCount: 15000,
        columnCount: 5,
        uploadDate: '2023-11-20',
        columns: [
            { name: 'station_id', type: 'string' },
            { name: 'date', type: 'date' },
            { name: 'province', type: 'string' },
            { name: 'rainfall_mm', type: 'number' },
            { name: 'temperature_c', type: 'number' }
        ],
        dataPreview: Array.from({ length: 10 }, (_, i) => ({
            station_id: `ST${101 + i}`,
            date: `2023-10-${1 + i}`,
            province: 'Jawa Barat',
            rainfall_mm: (Math.random() * 20).toFixed(2),
            temperature_c: (25 + Math.random() * 5).toFixed(2)
        })),
    },
    {
        id: 'DATASET-002',
        name: 'Data Kualitas Tanah Nasional',
        fileType: 'XLSX',
        size: '5.8 MB',
        rowCount: 5000,
        columnCount: 8,
        uploadDate: '2023-10-15',
        columns: [
            { name: 'sample_id', type: 'string' },
            { name: 'location_coord', type: 'string' },
            { name: 'ph', type: 'number' },
            { name: 'nitrogen_ppm', type: 'number' },
            { name: 'phosphor_ppm', type: 'number' },
            { name: 'potassium_ppm', type: 'number' },
            { name: 'organic_matter_percent', type: 'number' },
            { name: 'collection_date', type: 'date' },
        ],
        dataPreview: Array.from({ length: 10 }, (_, i) => ({
            sample_id: `SOIL${2001 + i}`,
            location_coord: `-6.2${i}, 106.8${i}`,
            ph: (5.5 + Math.random()).toFixed(2),
            nitrogen_ppm: (20 + Math.random() * 10).toFixed(2),
            phosphor_ppm: (15 + Math.random() * 5).toFixed(2),
            potassium_ppm: (30 + Math.random() * 15).toFixed(2),
            organic_matter_percent: (2 + Math.random()).toFixed(2),
            collection_date: `2023-09-${1 + i}`,
        })),
    }
];