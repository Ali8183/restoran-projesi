import apiService from './apiService';
import type { CartItem } from '../context/CartContext';

export interface OrderData {
  userId: number;
  orderItems: {
    menuItemId: number;
    quantity: number;
  }[];
}

export const createOrder = (userId: number, cart: CartItem[]) => {
  const orderData: OrderData = {
    userId,
    orderItems: cart.map(item => ({ menuItemId: item.id, quantity: item.quantity })),
  };
  return apiService.post('/order', orderData);
};

export const getUserOrders = (userId: number) => {
  return apiService.get(`/order/user/${userId}`);
}

export const getAllOrders = () => {
  return apiService.get('/order');
}

export const updateOrderStatus = (orderId: number, status: string) => {
  return apiService.put(`/order/${orderId}/status`, JSON.stringify(status), {
      headers: { 'Content-Type': 'application/json' }
  });
}

export const cancelOrder = (orderId: number) => {
  return apiService.put(`/order/${orderId}/cancel`);
}