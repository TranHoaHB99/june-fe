const BASE_URL = 'https://june-be.onrender.com';

const buildHeaders = (token, hasBody, customHeaders = {}) => {
  const headers = { ...customHeaders };

  headers['Accept'] = 'application/json';

  if (hasBody) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
};

export const apiRequest = async (endpoint, options = {}) => {
  const {
    method = 'GET',
    data,
    token,
    headers = {},
  } = options;

  const hasBody = data !== undefined;

  const config = {
    method,
    headers: buildHeaders(token, hasBody, headers),
  };

  if (hasBody) {
    config.body = JSON.stringify(data);
  }

  let response;

  try {
    response = await fetch(`${BASE_URL}${endpoint}`, config);
  } catch (networkError) {
    const error = new Error('Không thể kết nối tới máy chủ. Vui lòng kiểm tra lại kết nối.');
    error.cause = networkError;
    throw error;
  }

  let payload = null;

  try {
    payload = await response.json();
  } catch (parseError) {
    // ignore JSON parse errors for empty responses
  }

  if (!response.ok || payload?.success === false) {
    const error = new Error(payload?.message || 'Đã xảy ra lỗi. Vui lòng thử lại.');
    error.status = response.status;
    error.payload = payload;
    throw error;
  }

  return payload;
};

export default BASE_URL;

