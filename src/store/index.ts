import type { Client, Product, CartItem, ProductOrder, SystemUser, AuthState, AdminAuthState } from '../types';
import { seedClients, seedProducts, seedCart, seedOrders, seedSystemUsers } from '../data/seedData';

const STORAGE_KEYS = {
  CLIENTS: 'jsmerch_clients',
  PRODUCTS: 'jsmerch_products',
  CART: 'jsmerch_cart',
  ORDERS: 'jsmerch_orders',
  SYSTEM_USERS: 'jsmerch_system_users',
  CLIENT_AUTH: 'jsmerch_client_auth',
  ADMIN_AUTH: 'jsmerch_admin_auth',
  PENDING_OTP: 'jsmerch_pending_otp',
  INITIALIZED: 'jsmerch_initialized'
};

function getFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function setToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Failed to save to localStorage:', e);
  }
}

export function initializeStore(): void {
  const initialized = localStorage.getItem(STORAGE_KEYS.INITIALIZED);
  if (!initialized) {
    setToStorage(STORAGE_KEYS.CLIENTS, seedClients);
    setToStorage(STORAGE_KEYS.PRODUCTS, seedProducts);
    setToStorage(STORAGE_KEYS.CART, seedCart);
    setToStorage(STORAGE_KEYS.ORDERS, seedOrders);
    setToStorage(STORAGE_KEYS.SYSTEM_USERS, seedSystemUsers);
    setToStorage(STORAGE_KEYS.CLIENT_AUTH, { isAuthenticated: false, client: null });
    setToStorage(STORAGE_KEYS.ADMIN_AUTH, { isAuthenticated: false, admin: null });
    localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
  }
}

export function resetDemoData(): void {
  localStorage.clear();
  initializeStore();
}

// Client operations
export function getClients(): Client[] {
  return getFromStorage<Client[]>(STORAGE_KEYS.CLIENTS, seedClients);
}

export function getClientById(id: number): Client | undefined {
  return getClients().find(c => c.ClientId === id);
}

export function getClientByUsername(username: string): Client | undefined {
  return getClients().find(c => c.ClientUsername.toLowerCase() === username.toLowerCase());
}

export function usernameExists(username: string): boolean {
  return getClients().some(c => c.ClientUsername.toLowerCase() === username.toLowerCase());
}

export function addClient(client: Omit<Client, 'ClientId' | 'date_added' | 'ClientOTP'>): Client {
  const clients = getClients();
  const newId = Math.max(...clients.map(c => c.ClientId), 0) + 1;
  const otp = Math.floor(1000 + Math.random() * 9000);
  const newClient: Client = {
    ...client,
    ClientId: newId,
    ClientOTP: otp,
    date_added: new Date().toISOString(),
    ClientStatus: 'inactive'
  };
  clients.push(newClient);
  setToStorage(STORAGE_KEYS.CLIENTS, clients);
  return newClient;
}

export function updateClientStatus(clientId: number, status: 'active' | 'inactive'): void {
  const clients = getClients();
  const index = clients.findIndex(c => c.ClientId === clientId);
  if (index !== -1) {
    clients[index].ClientStatus = status;
    setToStorage(STORAGE_KEYS.CLIENTS, clients);
  }
}

export function updateClientPassword(clientId: number, password: string): void {
  const clients = getClients();
  const index = clients.findIndex(c => c.ClientId === clientId);
  if (index !== -1) {
    clients[index].ClientPassword = password;
    setToStorage(STORAGE_KEYS.CLIENTS, clients);
  }
}

export function verifyOTP(otp: number): Client | null {
  const pendingClient = getFromStorage<{ clientId: number } | null>(STORAGE_KEYS.PENDING_OTP, null);
  if (!pendingClient) return null;
  
  const clients = getClients();
  const client = clients.find(c => c.ClientId === pendingClient.clientId && c.ClientOTP === otp);
  if (client) {
    updateClientStatus(client.ClientId, 'active');
    localStorage.removeItem(STORAGE_KEYS.PENDING_OTP);
    return { ...client, ClientStatus: 'active' };
  }
  return null;
}

export function setPendingOTP(clientId: number): void {
  setToStorage(STORAGE_KEYS.PENDING_OTP, { clientId });
}

export function getPendingOTPClient(): Client | null {
  const pendingClient = getFromStorage<{ clientId: number } | null>(STORAGE_KEYS.PENDING_OTP, null);
  if (!pendingClient) return null;
  return getClientById(pendingClient.clientId) ?? null;
}

export function regenerateOTP(clientId: number): number {
  const clients = getClients();
  const index = clients.findIndex(c => c.ClientId === clientId);
  if (index !== -1) {
    const newOtp = Math.floor(1000 + Math.random() * 9000);
    clients[index].ClientOTP = newOtp;
    setToStorage(STORAGE_KEYS.CLIENTS, clients);
    return newOtp;
  }
  return 0;
}

// Product operations
export function getProducts(): Product[] {
  return getFromStorage<Product[]>(STORAGE_KEYS.PRODUCTS, seedProducts);
}

export function getActiveProducts(): Product[] {
  return getProducts().filter(p => p.DateArchived === null);
}

export function getProductById(id: number): Product | undefined {
  return getProducts().find(p => p.ProductId === id);
}

export function addProduct(product: Omit<Product, 'ProductId' | 'DateAdded' | 'DateArchived' | 'DateModified'>): Product {
  const products = getProducts();
  const newId = Math.max(...products.map(p => p.ProductId), 0) + 1;
  const newProduct: Product = {
    ...product,
    ProductId: newId,
    DateAdded: new Date().toISOString(),
    DateArchived: null,
    DateModified: null
  };
  products.push(newProduct);
  setToStorage(STORAGE_KEYS.PRODUCTS, products);
  return newProduct;
}

export function updateProduct(id: number, updates: Partial<Product>): void {
  const products = getProducts();
  const index = products.findIndex(p => p.ProductId === id);
  if (index !== -1) {
    products[index] = { ...products[index], ...updates, DateModified: new Date().toISOString() };
    setToStorage(STORAGE_KEYS.PRODUCTS, products);
  }
}

export function archiveProduct(id: number): void {
  const products = getProducts();
  const index = products.findIndex(p => p.ProductId === id);
  if (index !== -1) {
    products[index].DateArchived = new Date().toISOString();
    setToStorage(STORAGE_KEYS.PRODUCTS, products);
  }
}

// Cart operations
export function getCart(clientId: number): CartItem[] {
  const cart = getFromStorage<CartItem[]>(STORAGE_KEYS.CART, []);
  return cart.filter(item => item.ClientId === clientId && item.DateRemoved === null);
}

export function addToCart(clientId: number, product: Product): CartItem {
  const cart = getFromStorage<CartItem[]>(STORAGE_KEYS.CART, []);
  const existingItem = cart.find(
    item => item.ClientId === clientId && item.ProductName === product.ProductName && item.DateRemoved === null
  );
  
  if (existingItem) {
    existingItem.quantity += 1;
    setToStorage(STORAGE_KEYS.CART, cart);
    return existingItem;
  }
  
  const newId = Math.max(...cart.map(c => c.CartId), 0) + 1;
  const newItem: CartItem = {
    CartId: newId,
    ClientId: clientId,
    ProductCode: product.ProductCode,
    ProductName: product.ProductName,
    ProductDescription: product.ProductDescription,
    ProductPrice: product.ProductPrice,
    ProductQuantity: product.ProductQuantity,
    ProductPhoto: product.ProductPhoto,
    DateAdded: new Date().toISOString(),
    DateRemoved: null,
    quantity: 1
  };
  cart.push(newItem);
  setToStorage(STORAGE_KEYS.CART, cart);
  return newItem;
}

export function updateCartQuantity(cartId: number, quantity: number): void {
  const cart = getFromStorage<CartItem[]>(STORAGE_KEYS.CART, []);
  const index = cart.findIndex(c => c.CartId === cartId);
  if (index !== -1) {
    cart[index].quantity = quantity;
    setToStorage(STORAGE_KEYS.CART, cart);
  }
}

export function removeFromCart(cartId: number): void {
  const cart = getFromStorage<CartItem[]>(STORAGE_KEYS.CART, []);
  const index = cart.findIndex(c => c.CartId === cartId);
  if (index !== -1) {
    cart[index].DateRemoved = new Date().toISOString();
    setToStorage(STORAGE_KEYS.CART, cart);
  }
}

export function clearCart(clientId: number): void {
  const cart = getFromStorage<CartItem[]>(STORAGE_KEYS.CART, []);
  cart.forEach(item => {
    if (item.ClientId === clientId && item.DateRemoved === null) {
      item.DateRemoved = new Date().toISOString();
    }
  });
  setToStorage(STORAGE_KEYS.CART, cart);
}

// Order operations
export function getOrders(): ProductOrder[] {
  return getFromStorage<ProductOrder[]>(STORAGE_KEYS.ORDERS, seedOrders);
}

export function getOrdersByClient(clientId: number): ProductOrder[] {
  return getOrders().filter(o => o.ClientId === clientId);
}

export function createOrder(
  clientId: number,
  items: CartItem[],
  paymentMethod: string,
  shippingAddress: string,
  contactNumber: string
): ProductOrder[] {
  const orders = getOrders();
  const newOrders: ProductOrder[] = [];
  
  items.forEach(item => {
    const newId = Math.max(...orders.map(o => o.OrderId), 100100) + 1;
    const order: ProductOrder = {
      OrderId: newId,
      ClientId: clientId,
      ProductCode: item.ProductCode,
      ProductName: item.ProductName,
      ProductDescription: item.ProductDescription,
      ProductPrice: item.ProductPrice,
      ProductQuantity: item.quantity,
      PaymentMethod: paymentMethod,
      DateOrdered: new Date().toISOString(),
      OrderStatus: 'Pending',
      ShippingAddress: shippingAddress,
      ContactNumber: contactNumber
    };
    orders.push(order);
    newOrders.push(order);
  });
  
  setToStorage(STORAGE_KEYS.ORDERS, orders);
  return newOrders;
}

// System User (Admin) operations
export function getSystemUsers(): SystemUser[] {
  return getFromStorage<SystemUser[]>(STORAGE_KEYS.SYSTEM_USERS, seedSystemUsers);
}

export function getActiveSystemUsers(): SystemUser[] {
  return getSystemUsers().filter(u => u.Activity === 'active');
}

export function usernameAdminExists(username: string): boolean {
  return getSystemUsers().some(u => u.Username.toLowerCase() === username.toLowerCase());
}

export function updateSystemUserActivity(userId: number, activity: 'active' | 'inactive'): void {
  const users = getSystemUsers();
  const index = users.findIndex(u => u.UserId === userId);
  if (index !== -1) {
    users[index].Activity = activity;
    setToStorage(STORAGE_KEYS.SYSTEM_USERS, users);
  }
}

export function addSystemUser(user: Omit<SystemUser, 'UserId' | 'DateGranted' | 'UserPassword'>): SystemUser {
  const users = getSystemUsers();
  const newId = Math.max(...users.map(u => u.UserId), 0) + 1;
  const password = Math.random().toString(16).slice(2, 14);
  const newUser: SystemUser = {
    ...user,
    UserId: newId,
    UserPassword: password,
    DateGranted: new Date().toISOString(),
    Activity: 'active'
  };
  users.push(newUser);
  setToStorage(STORAGE_KEYS.SYSTEM_USERS, users);
  return newUser;
}

// Auth operations
export function getClientAuth(): AuthState {
  return getFromStorage<AuthState>(STORAGE_KEYS.CLIENT_AUTH, { isAuthenticated: false, client: null });
}

export function loginClient(username: string, password: string): { success: boolean; message: string; client?: Client } {
  const client = getClientByUsername(username);
  if (!client || client.ClientPassword !== password) {
    return { success: false, message: 'Login Failed' };
  }
  if (client.ClientStatus !== 'active') {
    setPendingOTP(client.ClientId);
    return { success: false, message: 'OTP Not Verified', client };
  }
  
  setToStorage(STORAGE_KEYS.CLIENT_AUTH, { isAuthenticated: true, client });
  return { success: true, message: 'Login Success', client };
}

export function refreshClientAuth(): void {
  const auth = getClientAuth();
  if (!auth.client) return;
  const latest = getClientById(auth.client.ClientId);
  if (latest) {
    setToStorage(STORAGE_KEYS.CLIENT_AUTH, { isAuthenticated: true, client: latest });
  }
}

export function logoutClient(): void {
  setToStorage(STORAGE_KEYS.CLIENT_AUTH, { isAuthenticated: false, client: null });
}

export function getAdminAuth(): AdminAuthState {
  return getFromStorage<AdminAuthState>(STORAGE_KEYS.ADMIN_AUTH, { isAuthenticated: false, admin: null });
}

export function loginAdmin(username: string, password: string): { success: boolean; message: string; admin?: SystemUser } {
  const users = getSystemUsers();
  const admin = users.find(u => u.Username === username && u.UserPassword === password);
  
  if (!admin) {
    return { success: false, message: 'Login Failed' };
  }
  if (admin.Activity !== 'active') {
    return { success: false, message: 'forbidden access' };
  }
  
  setToStorage(STORAGE_KEYS.ADMIN_AUTH, { isAuthenticated: true, admin });
  return { success: true, message: 'Logged in succesfully!', admin };
}

export function logoutAdmin(): void {
  setToStorage(STORAGE_KEYS.ADMIN_AUTH, { isAuthenticated: false, admin: null });
}

// CSV Export helpers
function csvEscape(value: string | number | null | undefined): string {
  const text = value == null ? '' : String(value);
  return `"${text.replace(/"/g, '""')}"`;
}

export function exportProductsCSV(): string {
  const products = getProducts();
  const headers = ['Product Code', 'Product Name', 'Price', 'Quantity'];
  const rows = products.map(p => [
    csvEscape(p.ProductCode),
    csvEscape(p.ProductName),
    csvEscape(p.ProductPrice),
    csvEscape(p.ProductQuantity),
  ].join(','));
  return [headers.join(','), ...rows].join('\n');
}

export function exportOrdersCSV(): string {
  const orders = getOrders();
  const headers = ['Product Code', 'Product Name', 'Price', 'Quantity', 'Payment', 'Date Ordered', 'Order Status'];
  const rows = orders.map(o => [
    csvEscape(o.ProductCode),
    csvEscape(o.ProductName),
    csvEscape(o.ProductPrice),
    csvEscape(o.ProductQuantity),
    csvEscape(o.PaymentMethod),
    csvEscape(o.DateOrdered),
    csvEscape(o.OrderStatus),
  ].join(','));
  return [headers.join(','), ...rows].join('\n');
}

export function exportClientsCSV(): string {
  const clients = getClients();
  const headers = ['Username', 'Name', 'Email', 'OTP used', 'Date Joined', 'Status'];
  const rows = clients.map(c => [
    csvEscape(c.ClientUsername),
    csvEscape(c.ClientFullName),
    csvEscape(c.ClientEmail),
    csvEscape(c.ClientOTP),
    csvEscape(c.date_added),
    csvEscape(c.ClientStatus),
  ].join(','));
  return [headers.join(','), ...rows].join('\n');
}

export function downloadCSV(content: string, filename: string): void {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}
