import apiService from './apiService';

export interface ReservationData {
  userId: number;
  customerName: string;
  reservationDate: string; // ISO string format
  numberOfGuests: number;
}

export const createReservation = (data: ReservationData) => {
  return apiService.post('/reservation', data);
};

export const getUserReservations = (userId: number) => {
  return apiService.get(`/reservation/user/${userId}`);
}

export const getAllReservations = () => {
  return apiService.get('/reservation');
}

export const updateReservationStatus = (id: number, status: string) => {
    return apiService.put(`/reservation/${id}/status`, JSON.stringify(status), {
        headers: { 'Content-Type': 'application/json' }
    });
  }

export interface UpdateReservationData {
  reservationDate: string; // ISO string
  numberOfGuests: number;
}

export const updateReservation = (id: number, data: UpdateReservationData) => {
    return apiService.put(`/reservation/${id}`, data);
}

export const cancelReservation = (id: number) => {
    return apiService.put(`/reservation/${id}/cancel`);
}