/**
 * JWT Token Utilities
 * Decode and extract data from JWT tokens
 */

export const decodeJWT = (token) => {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new Error('Invalid token format');
    }

    const payload = parts[1];
    const decoded = JSON.parse(atob(payload));
    return decoded;
  } catch (error) {
    console.error('Failed to decode JWT:', error);
    return null;
  }
};

export const getUserRoleFromToken = (token) => {
  const decoded = decodeJWT(token);
  return decoded?.role || null;
};

export const getUserFromToken = (token) => {
  const decoded = decodeJWT(token);
  return {
    id: decoded?.sub,
    username: decoded?.username,
    role: decoded?.role,
    grade: decoded?.grade
  };
};
