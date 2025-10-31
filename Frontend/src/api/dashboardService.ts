import apiService from './apiService';

export interface DashboardStats {
    pendingOrders: number;
    todaysReservations: number;
    totalMenuItems: number;
    totalRevenue: number;
}

export const getDashboardStats = () => {
    return apiService.get<DashboardStats>('/dashboard/stats');
}