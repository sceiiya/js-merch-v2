import type { Client, Product, CartItem, ProductOrder, SystemUser } from '../types';

export const seedClients: Client[] = [
  { ClientId: 1, ClientFullName: 'Jay Fourth', ClientUsername: 'Jayfourth', ClientPassword: 'Jaypass', ClientEmail: 'fourthcesar@gmail.com', ClientOTP: 9195, date_added: '2023-04-04T22:38:20', ClientStatus: 'active' },
  { ClientId: 2, ClientFullName: 'Fourth Jay', ClientUsername: 'Fourthjay', ClientPassword: 'Fourthpass', ClientEmail: 'fourthcesar@gmail.com', ClientOTP: 7530, date_added: '2023-04-04T22:50:50', ClientStatus: 'inactive' },
  { ClientId: 3, ClientFullName: 'TEST USER', ClientUsername: 'TESTUSER', ClientPassword: 'TESTUSER', ClientEmail: 'fourthcesar@gmail.com', ClientOTP: 5113, date_added: '2023-04-04T22:56:48', ClientStatus: 'inactive' },
  { ClientId: 4, ClientFullName: 'TESTING', ClientUsername: 'TESTING', ClientPassword: 'TESTING', ClientEmail: 'fourthcesar@gmail.com', ClientOTP: 9406, date_added: '2023-04-04T23:03:20', ClientStatus: 'inactive' },
  { ClientId: 5, ClientFullName: 'moleya', ClientUsername: 'socer', ClientPassword: 'monkee', ClientEmail: 'coronapungal111@gmail.com', ClientOTP: 1299, date_added: '2023-04-04T23:43:52', ClientStatus: 'inactive' },
  { ClientId: 6, ClientFullName: 'moleya', ClientUsername: 'socerr', ClientPassword: 'monkee', ClientEmail: 'coronapungal111@gmail.com', ClientOTP: 4029, date_added: '2023-04-04T23:48:16', ClientStatus: 'inactive' },
  { ClientId: 7, ClientFullName: 'asdw', ClientUsername: 'asdf', ClientPassword: 'iuboiub', ClientEmail: 'coronapungal111@gmail.com', ClientOTP: 3746, date_added: '2023-04-04T23:48:35', ClientStatus: 'inactive' },
  { ClientId: 8, ClientFullName: 'asdw', ClientUsername: 'asdfas', ClientPassword: 'iuboiub', ClientEmail: 'coronapungal111@gmail.com', ClientOTP: 1359, date_added: '2023-04-04T23:49:19', ClientStatus: 'inactive' },
  { ClientId: 9, ClientFullName: 'stbnt', ClientUsername: 'dafv', ClientPassword: 'dvfew', ClientEmail: 'coronapungal111@gmail.com', ClientOTP: 5467, date_added: '2023-04-04T23:49:35', ClientStatus: 'inactive' },
  { ClientId: 10, ClientFullName: 'stbnt', ClientUsername: 'dafvsaa', ClientPassword: 'dvfew', ClientEmail: 'coronapungal111@gmail.com', ClientOTP: 9447, date_added: '2023-04-04T23:51:14', ClientStatus: 'inactive' },
  { ClientId: 11, ClientFullName: 'stbnt', ClientUsername: 'dafvsaaasdw', ClientPassword: 'dvfew', ClientEmail: 'coronapungal111@gmail.com', ClientOTP: 8465, date_added: '2023-04-04T23:52:52', ClientStatus: 'inactive' },
  { ClientId: 12, ClientFullName: 'sdfwe', ClientUsername: 'sceiiyaewfvwe', ClientPassword: 'dsafe', ClientEmail: 'coronapungal111@gmail.com', ClientOTP: 4353, date_added: '2023-04-04T23:53:20', ClientStatus: 'inactive' },
  { ClientId: 13, ClientFullName: 'S Test Reg', ClientUsername: 'TestRegSc', ClientPassword: 'marumaru', ClientEmail: 'coronapungal111@gmail.com', ClientOTP: 4113, date_added: '2023-04-05T10:43:19', ClientStatus: 'inactive' },
  { ClientId: 14, ClientFullName: 'S Test Reg', ClientUsername: 'TestRegSce', ClientPassword: 'marumaru', ClientEmail: 'coronapungal111@gmail.com', ClientOTP: 9576, date_added: '2023-04-05T10:48:55', ClientStatus: 'inactive' },
  { ClientId: 15, ClientFullName: 'Mero', ClientUsername: 'moiikai', ClientPassword: 'miokai', ClientEmail: 'coronapungal111@gmail.com', ClientOTP: 8554, date_added: '2023-04-05T10:53:25', ClientStatus: 'inactive' },
  { ClientId: 16, ClientFullName: 'test again', ClientUsername: 'moleke', ClientPassword: 'monke', ClientEmail: 'coronapungal111@gmail.com', ClientOTP: 8949, date_added: '2023-04-05T11:00:04', ClientStatus: 'inactive' },
  { ClientId: 17, ClientFullName: 'asd', ClientUsername: 'morn', ClientPassword: 'sasa', ClientEmail: 'coronapungal111@gmail.com', ClientOTP: 8273, date_added: '2023-04-05T11:28:22', ClientStatus: 'inactive' },
  { ClientId: 18, ClientFullName: 'as', ClientUsername: 'as', ClientPassword: 'moi', ClientEmail: 'coronapungal111@gmail.com', ClientOTP: 3655, date_added: '2023-04-05T11:29:38', ClientStatus: 'active' },
  { ClientId: 19, ClientFullName: 'Last Test', ClientUsername: 'TestScee', ClientPassword: 'monkai', ClientEmail: 'coronapungal111@gmail.com', ClientOTP: 7808, date_added: '2023-04-05T17:21:51', ClientStatus: 'inactive' },
];

export const seedProducts: Product[] = [
  { ProductId: 1, ProductCode: 'Polo', ProductName: 'Polo Shirt 1', ProductDescription: 'Checkered', ProductPrice: 100, ProductQuantity: 10, ProductPhoto: '642c3f7ce3e16.jpg', DateAdded: '2023-04-04T23:17:16', DateArchived: null, DateModified: null },
  { ProductId: 2, ProductCode: 'Polo', ProductName: 'Polo Shirt 2', ProductDescription: 'Stripes', ProductPrice: 200, ProductQuantity: 200, ProductPhoto: '642c3fab2c906.jpg', DateAdded: '2023-04-04T23:18:03', DateArchived: null, DateModified: null },
  { ProductId: 3, ProductCode: 'Polo', ProductName: 'Polo Shirt 3', ProductDescription: 'Pink and Blue Checkered', ProductPrice: 300, ProductQuantity: 50, ProductPhoto: '642c3fd7dcd42.jpg', DateAdded: '2023-04-04T23:18:47', DateArchived: null, DateModified: null },
  { ProductId: 4, ProductCode: 'Polo', ProductName: 'Polo Shirt 4', ProductDescription: 'Plain Gray', ProductPrice: 500, ProductQuantity: 100, ProductPhoto: '642c3ff859c56.jpg', DateAdded: '2023-04-04T23:19:20', DateArchived: null, DateModified: null },
];

export const seedCart: CartItem[] = [
  { CartId: 1, ClientId: 1, ProductCode: 'Polo', ProductName: 'Polo Shirt 1', ProductDescription: 'Checkered', ProductPrice: 100, ProductQuantity: 10, ProductPhoto: '642c3f7ce3e16.jpg', DateAdded: '2023-04-04T23:20:11', DateRemoved: null, quantity: 1 },
  { CartId: 2, ClientId: 1, ProductCode: 'Polo', ProductName: 'Polo Shirt 2', ProductDescription: 'Stripes', ProductPrice: 200, ProductQuantity: 200, ProductPhoto: '642c3fab2c906.jpg', DateAdded: '2023-04-04T23:20:14', DateRemoved: null, quantity: 1 },
  { CartId: 3, ClientId: 1, ProductCode: 'Polo', ProductName: 'Polo Shirt 3', ProductDescription: 'Pink and Blue Checkered', ProductPrice: 300, ProductQuantity: 50, ProductPhoto: '642c3fd7dcd42.jpg', DateAdded: '2023-04-04T23:20:16', DateRemoved: null, quantity: 1 },
  { CartId: 4, ClientId: 1, ProductCode: 'Polo', ProductName: 'Polo Shirt 4', ProductDescription: 'Plain Gray', ProductPrice: 500, ProductQuantity: 100, ProductPhoto: '642c3ff859c56.jpg', DateAdded: '2023-04-04T23:20:18', DateRemoved: null, quantity: 1 },
  { CartId: 5, ClientId: 18, ProductCode: 'Polo', ProductName: 'Polo Shirt 1', ProductDescription: 'Checkered', ProductPrice: 100, ProductQuantity: 10, ProductPhoto: '642c3f7ce3e16.jpg', DateAdded: '2023-04-05T11:40:22', DateRemoved: '2023-04-05T11:41:09', quantity: 1 },
  { CartId: 6, ClientId: 18, ProductCode: 'Polo', ProductName: 'Polo Shirt 4', ProductDescription: 'Plain Gray', ProductPrice: 500, ProductQuantity: 100, ProductPhoto: '642c3ff859c56.jpg', DateAdded: '2023-04-05T11:47:46', DateRemoved: '2023-04-05T11:48:09', quantity: 1 },
];

export const seedOrders: ProductOrder[] = [
  {
    OrderId: 100101,
    ClientId: 1,
    ProductCode: 'Polo',
    ProductName: 'Checking Polo',
    ProductDescription: 'This is a polo',
    ProductPrice: 200,
    ProductQuantity: 2,
    PaymentMethod: '',
    DateOrdered: '',
    OrderStatus: '',
    ShippingAddress: '',
    ContactNumber: '',
  },
];

export const seedSystemUsers: SystemUser[] = [
  { UserId: 1, UserFullName: 'admin', UserPosition: 'co-founder', Username: 'admin', UserPassword: 'admin', UserEmail: 'admin@admin.com', DateGranted: '2023-04-04T22:42:09', Activity: 'active' },
  { UserId: 2, UserFullName: 'see ya', UserPosition: 'co-founder', Username: 'sceiiya', UserPassword: '3b878f4544a4', UserEmail: 'coronapungal111@gmail.com', DateGranted: '2023-04-04T23:02:38', Activity: 'active' },
  { UserId: 3, UserFullName: 'Morning', UserPosition: 'co-founder', Username: 'Glam', UserPassword: 'd5d68d2e14f4', UserEmail: 'coronapungal111@gmail.com', DateGranted: '2023-04-05T07:42:40', Activity: 'active' },
];
