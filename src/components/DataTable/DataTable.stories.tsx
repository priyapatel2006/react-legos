import type { Meta, StoryObj } from '@storybook/react';
import DataTable from './DataTable';
import type { Column } from './DataTable.types';

// Sample data types
interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
}

// Sample data
const sampleUsers: User[] = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'Admin',
    status: 'active',
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    role: 'User',
    status: 'active',
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob.johnson@example.com',
    role: 'Moderator',
    status: 'inactive',
  },
  {
    id: 4,
    name: 'Alice Brown',
    email: 'alice.brown@example.com',
    role: 'User',
    status: 'active',
  },
];

// Column definitions
const userColumns: Column<User>[] = [
  {
    key: 'name',
    title: 'Name',
    dataIndex: 'name',
    sortable: true,
  },
  {
    key: 'email',
    title: 'Email',
    dataIndex: 'email',
    sortable: true,
  },
  {
    key: 'role',
    title: 'Role',
    dataIndex: 'role',
    sortable: true,
    render: (value: string) => (
      <span
        className={`px-2 py-1 text-xs font-medium rounded-full ${
          value === 'Admin'
            ? 'bg-purple-100 text-purple-800'
            : value === 'Moderator'
            ? 'bg-blue-100 text-blue-800'
            : 'bg-gray-100 text-gray-800'
        }`}
      >
        {value}
      </span>
    ),
  },
  {
    key: 'status',
    title: 'Status',
    dataIndex: 'status',
    sortable: true,
    render: (value: string) => (
      <span
        className={`px-2 py-1 text-xs font-medium rounded-full ${
          value === 'active'
            ? 'bg-green-100 text-green-800'
            : 'bg-red-100 text-red-800'
        }`}
      >
        {value}
      </span>
    ),
  },
];

const meta: Meta = {
  title: 'Components/DataTable',
  component: DataTable,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A flexible data table component with sorting, selection, pagination, and loading states.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    loading: {
      control: 'boolean',
      description: 'Shows loading state when true',
    },
    selectable: {
      control: 'boolean',
      description: 'Enables row selection when true',
    },
    pagination: {
      control: 'boolean',
      description: 'Enables pagination when true',
    },
    striped: {
      control: 'boolean',
      description: 'Alternating row colors when true',
    },
    hover: {
      control: 'boolean',
      description: 'Row hover effects when true',
    },
    compact: {
      control: 'boolean',
      description: 'Reduced padding when true',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Essential stories
export const Default: Story = {
  render: () => (
    <DataTable
      data={sampleUsers}
      columns={userColumns}
    />
  ),
};

export const Loading: Story = {
  render: () => (
    <DataTable
      data={sampleUsers}
      columns={userColumns}
      loading={true}
    />
  ),
};

export const Empty: Story = {
  render: () => (
    <DataTable
      data={[]}
      columns={userColumns}
      emptyStateMessage="No users found."
    />
  ),
};

export const Selectable: Story = {
  render: () => (
    <DataTable
      data={sampleUsers}
      columns={userColumns}
      selectable={true}
      onRowSelect={(selectedRows) => {
        console.log('Selected rows:', selectedRows);
      }}
    />
  ),
};

export const WithPagination: Story = {
  render: () => (
    <DataTable
      data={[...sampleUsers, ...sampleUsers]}
      columns={userColumns}
      pagination={true}
      pageSize={3}
    />
  ),
};

export const FullFeatured: Story = {
  render: () => (
    <DataTable
      data={[...sampleUsers, ...sampleUsers]}
      columns={userColumns}
      selectable={true}
      pagination={true}
      pageSize={3}
      striped={true}
      hover={true}
      onRowSelect={(selectedRows) => {
        console.log('Selected rows:', selectedRows);
      }}
      onSortChange={(sortBy, sortOrder) => {
        console.log('Sort changed:', sortBy, sortOrder);
      }}
    />
  ),
};
