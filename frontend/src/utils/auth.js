// Authentication utility functions

export const isAuthenticated = () => {
  return !!localStorage.getItem('token');
};

export const getUserRole = () => {
  return localStorage.getItem('userRole');
};

export const getUserId = () => {
  return localStorage.getItem('userId');
};

export const setAuthData = (token, userRole, userId) => {
  localStorage.setItem('token', token);
  localStorage.setItem('userRole', userRole);
  localStorage.setItem('userId', userId);
};

export const clearAuthData = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('userRole');
  localStorage.removeItem('userId');
};

export const hasRole = (requiredRole) => {
  const userRole = getUserRole();
  return userRole === requiredRole;
};

export const hasAnyRole = (roles) => {
  const userRole = getUserRole();
  return roles.includes(userRole);
}; 