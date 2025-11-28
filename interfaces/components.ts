// Atomic Design Component Interfaces

// ============= ATOM INTERFACES =============

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

export interface BadgeProps {
  children: React.ReactNode;
  variant?: "success" | "warning" | "error" | "info" | "default";
  size?: "sm" | "md" | "lg";
}

export interface AvatarProps {
  src?: string;
  alt: string;
  size?: "sm" | "md" | "lg" | "xl";
  fallback?: string;
}

export interface IconProps {
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

// ============= MOLECULE INTERFACES =============

export interface FormFieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface SelectFieldProps {
  label: string;
  name: string;
  options: Array<{ value: string; label: string }>;
  error?: string;
  required?: boolean;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

export interface SearchBarProps {
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
}

export interface PriceDisplayProps {
  price: number;
  currency?: string;
  unit?: string;
  size?: "sm" | "md" | "lg";
}

export interface RatingDisplayProps {
  rating: number;
  maxRating?: number;
  showNumber?: boolean;
  size?: "sm" | "md" | "lg";
}

export interface StatusBadgeProps {
  status: "pending" | "confirmed" | "delivered" | "cancelled";
}

export interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

// ============= ORGANISM INTERFACES =============

export interface ProductCardProps {
  product: {
    id: string;
    name: string;
    description: string;
    price: number;
    unit: string;
    stock: number;
    imageUrl?: string;
    farmerName?: string;
    category: string;
  };
  onAddToCart?: (productId: string, quantity: number) => void;
  onViewDetails?: (productId: string) => void;
}

export interface OrderCardProps {
  order: {
    id: string;
    items: Array<{
      productName: string;
      quantity: number;
      price: number;
      unit: string;
    }>;
    totalAmount: number;
    status: "pending" | "confirmed" | "delivered" | "cancelled";
    createdAt: string;
    deliveryAddress: string;
    farmerName?: string;
  };
  userRole?: "user" | "farmer";
  onUpdateStatus?: (orderId: string, status: string) => void;
  onViewDetails?: (orderId: string) => void;
}

export interface CartItemProps {
  item: {
    product: {
      id: string;
      name: string;
      price: number;
      unit: string;
      imageUrl?: string;
    };
    quantity: number;
  };
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

export interface NavbarProps {
  user?: {
    name: string;
    role: "user" | "farmer";
    avatar?: string;
  };
  onLogout: () => void;
}

export interface FarmerCardProps {
  farmer: {
    id: string;
    name: string;
    email: string;
    phone?: string;
    avatar?: string;
    averageRating?: number;
    totalProducts?: number;
  };
  onViewProfile?: (farmerId: string) => void;
  onViewProducts?: (farmerId: string) => void;
}

export interface ProductFormProps {
  product?: {
    id?: string;
    name: string;
    description: string;
    price: number;
    unit: string;
    category: string;
    stock: number;
    imageUrl?: string;
  };
  onSubmit: (data: any) => void;
  onCancel?: () => void;
  isLoading?: boolean;
}

export interface RatingFormProps {
  orderId: string;
  farmerId: string;
  onSubmit: (data: { rating: number; comment: string }) => void;
  onCancel?: () => void;
  isLoading?: boolean;
}

// ============= TEMPLATE INTERFACES =============

export interface PageLayoutProps {
  children: React.ReactNode;
  title?: string;
  showNavbar?: boolean;
  showFooter?: boolean;
}

export interface DashboardLayoutProps {
  children: React.ReactNode;
  sidebar: React.ReactNode;
  header?: React.ReactNode;
}

export interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}
