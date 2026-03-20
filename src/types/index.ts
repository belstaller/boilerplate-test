// Common types used across the application

export interface BaseComponent {
  className?: string;
  children?: React.ReactNode;
}

export interface ApiResponse<T = any> {
  data: T;
  message: string;
  success: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

// Add more types as your application grows