## Legos UI

A minimal React + TypeScript component library (InputField, DataTable) built with Vite and Storybook.

### Live
- **App**: [https://your-react-app-url](https://your-react-app-url)
- **Storybook**: [https://your-storybook-url](https://your-storybook-url)

### Quick start
```bash
npm install
npm run dev        # React app at http://localhost:5173
npm run storybook  # Storybook at http://localhost:6006
```

### Components

#### InputField
- Text input with variants, sizes, validation, clear button, and password toggle.

Usage:
```tsx
import InputField from './components/InputField';

<InputField
  label="Email"
  type="email"
  placeholder="you@example.com"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
  showClearButton
  invalid={!!error}
  errorMessage={error}
/>
```

Key props:
- `value?: string`, `onChange?: (e) => void`
- `label?: string`, `placeholder?: string`
- `type?: 'text' | 'password' | 'email' | 'number'` (default `'text'`)
- `variant?: 'filled' | 'outlined' | 'ghost'` (default `'outlined'`)
- `size?: 'sm' | 'md' | 'lg'` (default `'md'`)
- `required?: boolean`, `disabled?: boolean`
- `invalid?: boolean`, `errorMessage?: string`, `helperText?: string`
- `showClearButton?: boolean`, `showPasswordToggle?: boolean`
- `loading?: boolean`, `className?: string`, `onClear?: () => void`

#### DataTable
- Generic table with sortable columns, selection, pagination, and custom cell rendering.

Usage:
```tsx
import DataTable from './components/DataTable';
import type { Column } from './components/DataTable/DataTable.types';

interface User { id: number; name: string; email: string; role: string; }

const columns: Column<User>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
];

<DataTable
  data={users}
  columns={columns}
  selectable
  pagination
  pageSize={10}
/>
```

Key props:
- `data: T[]`, `columns: Column<T>[]`
- `loading?: boolean`
- `selectable?: boolean`, `onRowSelect?: (rows: T[]) => void`
- `pagination?: boolean`, `pageSize?: number`
- `onSortChange?: (column: keyof T, order: 'asc' | 'desc') => void`
- `striped?: boolean`, `hover?: boolean`, `compact?: boolean`
- `rowKey?: keyof T | (record: T) => string | number`
- `emptyStateMessage?: string`, `className?: string`

### Scripts
- **dev**: start the Vite dev server
- **build**: type-check and build the app
- **storybook**: run Storybook locally
- **build-storybook**: build static Storybook
- **test**: run Playwright tests

### License
MIT
