export type Role = 'USER' | 'ADMIN';

export type OrderStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'CANCELLED' | 'PARTIAL' | 'REFUNDED';

export type TransactionType = 'DEPOSIT' | 'SPEND' | 'REFUND';

export interface User {
  id: string;
  email: string;
  name?: string;
  balance: number;
  role: Role;
  createdAt: Date;
  updatedAt: Date;
}

export interface Service {
  id: string;
  name: string;
  description?: string;
  category: string;
  price: number;
  minQuantity: number;
  maxQuantity: number;
  active: boolean;
}

export interface Order {
  id: string;
  userId: string;
  serviceId: string;
  link: string;
  quantity: number;
  totalPrice: number;
  status: OrderStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface Transaction {
  id: string;
  userId: string;
  amount: number;
  type: TransactionType;
  status: string;
  description?: string;
  createdAt: Date;
}
