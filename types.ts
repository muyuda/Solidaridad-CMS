export interface Page {
  id: string;
  title: string;
  component: string;
  icon?: React.ComponentType<{ className?: string }>;
}

export interface NavSection {
  title: string;
  pages: Page[];
}

export interface CrudColumn<T> {
  header: string;
  accessor: keyof T;
  render?: (item: T) => React.ReactNode;
}

export interface CrudPageProps<T> {
  title: string;
  columns: CrudColumn<T>[];
  data: T[];
  searchableFields: (keyof T)[];
  filterableFields: {
    field: keyof T;
    label: string;
    options: string[];
  }[];
}

export interface DatasetColumn {
  name: string;
  type: 'string' | 'number' | 'date';
}

export interface Dataset {
  id: string;
  name: string;
  fileType: 'CSV' | 'XLSX';
  size: string;
  rowCount: number;
  columnCount: number;
  uploadDate: string;
  columns: DatasetColumn[];
  dataPreview: Record<string, any>[];
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'confirmation';
  onConfirm?: () => void;
}

// App-specific types
export interface Kebun {
  id: string;
  name: string;
  location: string;
  area: number;
  polygon: string;
  coordinate: string;
  status: 'Verified' | 'Pending Verification';
  owner: string;
}

export interface Petani {
  id: string;
  name: string;
  phone: string;
  address: string;
  joinDate: string;
  status: 'Active' | 'Inactive';
  documentStatus: 'Complete' | 'Incomplete';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'SuperAdmin' | 'Field Officer' | 'Farmers';
  lastLogin: string;
  status: 'Active' | 'Inactive';
  assignedFarmerIds: string[];
}

export interface Role {
  id: string;
  name: 'SuperAdmin' | 'Field Officer' | 'Farmers';
  permissions: string[];
  userCount: number;
}

export type MaterialType = 'youtube' | 'video' | 'pdf' | 'text';
export interface Material {
  id: string;
  type: MaterialType;
  title: string;
  content: string; // URL for youtube/video/pdf, or text content
}

export type QuestionType = 'multiple-choice' | 'descriptive' | 'single-selection';
export interface QuizQuestion {
  id: string;
  type: QuestionType;
  question: string;
  options?: string[];
  answer: string | string[];
  points: number;
}

export interface ELearning {
  id: string;
  title: string;
  category: 'Cultivation' | 'Business' | 'Technology';
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  materials: Material[];
  quiz: QuizQuestion[];
}

// WebGIS Types
export type ViewType = 'GIS' | 'Dashboard' | 'Combo';

export interface View {
  id: string;
  name: string;
  type: ViewType;
  reportId: string;
  reportName: string;
}

export interface WebGisReport {
  id: string;
  name: string;
  owner: string;
  createdAt: string;
  views: View[];
  reportType: 'PDF' | 'GeoJSON' | 'Shapefile';
}

export interface WebGisTemplate {
  id: string;
  name: string;
  description: string;
}