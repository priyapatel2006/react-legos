export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  type?: 'text' | 'password' | 'email' | 'number';
  name?: string;
  id?: string;
  required?: boolean;
  showClearButton?: boolean;
  showPasswordToggle?: boolean;
  loading?: boolean;
  className?: string;
  onClear?: () => void;
}