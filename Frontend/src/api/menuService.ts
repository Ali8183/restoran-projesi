import apiService from './apiService';

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl?: string;
}
export type CreateMenuItemData = Omit<MenuItem, 'id'>;

export const getMenuItems = () => {
  return apiService.get<MenuItem[]>('/menu');
};

export const createMenuItem = (data: CreateMenuItemData) => {
  return apiService.post<MenuItem>('/menu', data);
};

export const updateMenuItem = (id: number, data: MenuItem) => {
  return apiService.put(`/menu/${id}`, data);
};

export const deleteMenuItem = (id: number) => {
  return apiService.delete(`/menu/${id}`);
};