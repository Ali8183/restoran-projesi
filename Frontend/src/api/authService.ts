import apiService from './apiService';

interface UserRegisterData {
  email: string;
  password: string;
}
interface UserLoginData {
  email: string;
  password: string;
}
export const registerUser = (data: UserRegisterData) => {
  return apiService.post('/auth/register', data);
};

export const loginUser = (data: UserLoginData) => {
  return apiService.post('/auth/login', data);
};