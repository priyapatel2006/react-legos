export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
  width?: string | number;
  align?: 'left' | 'center' | 'right';
  render?: (value: any, record: T, index: number) => React.ReactNode;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
  className?: string;
  emptyStateMessage?: string;
  rowKey?: keyof T | ((record: T) => string | number);
  pagination?: boolean;
  pageSize?: number;
  onSortChange?: (sortBy: keyof T, sortOrder: 'asc' | 'desc') => void;
  striped?: boolean;
  hover?: boolean;
  compact?: boolean;
}

export interface SortState<T> {
  column: keyof T | null;
  order: 'asc' | 'desc' | null;
}
