import { useState } from 'react';
import InputField from './components/InputField';
import DataTable from './components/DataTable';
import type { Column } from './components/DataTable/DataTable.types';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
}

const sampleUsers: User[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'active' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'inactive' },
];

const columns: Column<User>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
  { key: 'role', title: 'Role', dataIndex: 'role', sortable: true },
  {
    key: 'status',
    title: 'Status',
    dataIndex: 'status',
    sortable: true,
    render: (value: string) => (
      <span
        className={`px-2 py-1 text-xs font-medium rounded-full ${value === 'active'
            ? 'bg-green-100 text-green-800'
            : 'bg-red-100 text-red-800'
          }`}
      >
        {value}
      </span>
    ),
  },
];

function App() {
  const [inputValue, setInputValue] = useState('');
  const [emailValue, setEmailValue] = useState('');

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-teal-500 mb-4">
            React Legos
          </h1>
        </header>

        <div className="space-y-12">
          <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              InputField Component
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <InputField
                  label="Name"
                  placeholder="Enter your name"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  helperText="Basic input field"
                />
              </div>

              <div>
                <InputField
                  label="Email Address"
                  type="email"
                  placeholder="john@example.com"
                  value={emailValue}
                  onChange={(e) => setEmailValue(e.target.value)}
                  required
                  showClearButton
                  errorMessage={
                    emailValue && !emailValue.includes('@')
                      ? 'Please enter a valid email address'
                      : undefined
                  }
                  invalid={emailValue ? !emailValue.includes('@') : false}
                />
              </div>

              <div>
                <InputField
                  label="Password"
                  type="password"
                  placeholder="Enter password"
                  showPasswordToggle
                  showClearButton
                  required
                  helperText="Password with toggle"
                />
              </div>

              <div>
                <InputField
                  placeholder="Disabled state"
                  disabled
                  value="Cannot edit"
                />
              </div>
            </div>
          </section>

          {/* DataTable Component Demo */}
          <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              DataTable Component
            </h2>

            <div className="space-y-8">
              <div>
                <DataTable
                  data={[...sampleUsers, ...sampleUsers]}
                  columns={columns}
                  selectable
                  pagination
                  pageSize={3}
                  onRowSelect={(selectedRows) => {
                    console.log('Selected:', selectedRows);
                  }}
                />
              </div>
            </div>
          </section>
        </div>

        <footer className="mt-12 text-center text-gray-500">
          <p>Built with React, TypeScript, and Tailwind CSS</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
