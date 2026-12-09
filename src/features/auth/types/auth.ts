// POST /auth/login request body
export interface LoginInput {
  email: string;
  password: string;
}

// POST /auth/login response body
export interface LoginResponse {
  token: string;
  user: { email: string };
}
