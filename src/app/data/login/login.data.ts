import { LoginResponse } from '../../models/login.model';

export const LOGIN_MOCK_DATA: LoginResponse = {
  accessToken: 'fake-jwt-token',
  user: {
    id: 1,
    name: 'Bao Dang',
    email: 'bao@example.com',
  },
};
