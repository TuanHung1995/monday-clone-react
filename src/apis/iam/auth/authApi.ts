import axiosClient from '../../configs/axiosClient';
import type { LoginRequest } from '@appTypes/auth';

export const authApi = {
  login: (data: LoginRequest) => {
    return axiosClient.post('/auth/login', data);
  },

  logout: () => {
    return axiosClient.post('/auth/logout');
  },
  
  refreshToken: () => {
    return axiosClient.post('/auth/refresh-token');
  }
};