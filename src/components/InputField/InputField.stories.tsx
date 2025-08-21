import type { Meta, StoryObj } from '@storybook/react';
import InputField from './InputField';

const meta: Meta<typeof InputField> = {
  title: 'Components/InputField',
  component: InputField,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A flexible input component with validation states, multiple variants, and accessibility features.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'radio' },
      options: ['filled', 'outlined', 'ghost'],
    },
    size: {
      control: { type: 'radio' },
      options: ['sm', 'md', 'lg'],
    },
    type: {
      control: { type: 'select' },
      options: ['text', 'password', 'email', 'number'],
    },
    onChange: { action: 'changed' },
    onClear: { action: 'cleared' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Essential stories
export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
  },
};

export const WithLabel: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter your username',
  },
};

export const WithError: Story = {
  args: {
    label: 'Email',
    placeholder: 'john.doe@example.com',
    errorMessage: 'Please enter a valid email address.',
    invalid: true,
    value: 'invalid-email',
    type: 'email',
  },
};

export const PasswordWithToggle: Story = {
  args: {
    label: 'Password',
    placeholder: 'Enter your password',
    type: 'password',
    showPasswordToggle: true,
    value: 'secretpassword',
  },
};

export const Variants: Story = {
  render: () => (
    <div className="w-full max-w-md space-y-4">
      <InputField
        label="Outlined (Default)"
        placeholder="Outlined variant"
        variant="outlined"
      />
      <InputField
        label="Filled"
        placeholder="Filled variant"
        variant="filled"
      />
      <InputField
        label="Ghost"
        placeholder="Ghost variant"
        variant="ghost"
      />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="w-full max-w-md space-y-4">
      <InputField
        label="Small"
        placeholder="Small input"
        size="sm"
      />
      <InputField
        label="Medium"
        placeholder="Medium input"
        size="md"
      />
      <InputField
        label="Large"
        placeholder="Large input"
        size="lg"
      />
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div className="w-full max-w-md space-y-4">
      <InputField
        label="Normal"
        placeholder="Normal state"
        helperText="This is a normal input field"
      />
      <InputField
        label="Disabled"
        placeholder="Disabled state"
        disabled
        value="Cannot edit"
      />
      <InputField
        label="Loading"
        placeholder="Loading state"
        loading
      />
      <InputField
        label="Error"
        placeholder="Error state"
        invalid
        errorMessage="Something went wrong"
        value="Invalid input"
      />
    </div>
  ),
};