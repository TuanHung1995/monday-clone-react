import axiosClient from '../../configs/axiosClient';
import type { UserProfile, ChangePasswordRequest } from '@appTypes/auth';

export const userApi = {
  getMe: (): Promise<UserProfile> => {
    return axiosClient.get('/users/me');
  },

  changePassword: (data: ChangePasswordRequest) => {
    return axiosClient.put("/users/change-password", data);
  },
};