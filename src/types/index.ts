export interface Client {
  ClientId: number;
  ClientFullName: string;
  ClientUsername: string;
  ClientPassword: string;
  ClientEmail: string;
  ClientOTP: number;
  date_added: string;
  ClientStatus: 'active' | 'inactive';
}

export interface Product {
  ProductId: number;
  ProductCode: string;
  ProductName: string;
  ProductDescription: string;
  ProductPrice: number;
  ProductQuantity: number;
  ProductPhoto: string;
  DateAdded: string;
  DateArchived: string | null;
  DateModified: string | null;
}

export interface CartItem {
  CartId: number;
  ClientId: number;
  ProductCode: string;
  ProductName: string;
  ProductDescription: string;
  ProductPrice: number;
  ProductQuantity: number;
  ProductPhoto: string;
  DateAdded: string;
  DateRemoved: string | null;
  quantity: number;
}

export interface ProductOrder {
  OrderId: number;
  ClientId: number;
  ProductCode: string;
  ProductName: string;
  ProductDescription: string;
  ProductPrice: number;
  ProductQuantity: number;
  PaymentMethod: string;
  DateOrdered: string;
  OrderStatus: string;
  ShippingAddress: string;
  ContactNumber: string;
}

export interface SystemUser {
  UserId: number;
  UserFullName: string;
  UserPosition: 'manager' | 'supervisor' | 'co-founder';
  Username: string;
  UserPassword: string;
  UserEmail: string;
  DateGranted: string;
  Activity: 'active' | 'inactive';
}

export interface AuthState {
  isAuthenticated: boolean;
  client: Client | null;
}

export interface AdminAuthState {
  isAuthenticated: boolean;
  admin: SystemUser | null;
}
