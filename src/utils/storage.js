const AUTH_KEY = 'authData';

const safeParse = (value) => {
  try {
    return value ? JSON.parse(value) : null;
  } catch (error) {
    console.error('Failed to parse auth data from storage', error);
    return null;
  }
};

export const setAuthData = ({ user, token }) => {
  const payload = JSON.stringify({ user, token });
  localStorage.setItem(AUTH_KEY, payload);
};

export const getAuthData = () => {
  return safeParse(localStorage.getItem(AUTH_KEY));
};

export const getAuthToken = () => {
  const auth = getAuthData();
  return auth?.token ?? null;
};

export const getCurrentUser = () => {
  const auth = getAuthData();
  return auth?.user ?? null;
};

export const clearAuthData = () => {
  localStorage.removeItem(AUTH_KEY);
};

