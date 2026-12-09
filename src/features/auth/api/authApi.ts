import type { LoginInput } from '../types/auth';

// Fake login: any email works, password needs at least 6 characters
async function login(input: LoginInput) {
  await new Promise((resolve) => setTimeout(resolve, 300));

  if (input.email === '' || input.password.length < 6) {
    throw new Error('Invalid email or password');
  }

  return {
    token: 'fake-token-' + Date.now(),
    user: { email: input.email },
  };
}

export const authApi = { login };
