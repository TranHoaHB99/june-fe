// Validation utility functions

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  if (password.length < 6 || password.length > 10) {
    return 'Mật khẩu phải có từ 6-10 ký tự';
  }
  if (!/\d/.test(password)) {
    return 'Mật khẩu phải chứa ít nhất một số';
  }
  if (!/[a-z]/.test(password)) {
    return 'Mật khẩu phải chứa ít nhất một chữ thường';
  }
  if (!/[A-Z]/.test(password)) {
    return 'Mật khẩu phải chứa ít nhất một chữ hoa';
  }
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    return 'Mật khẩu phải chứa ít nhất một ký tự đặc biệt';
  }
  return null;
};

export const validateName = (name) => {
  if (!name || name.trim().length === 0) {
    return 'Tên không được để trống';
  }
  if (!/^[a-zA-ZÀ-ỹ\s]+$/.test(name)) {
    return 'Tên chỉ được chứa chữ cái';
  }
  return null;
};

export const validatePhone = (phone) => {
  if (!phone || phone.trim().length === 0) {
    return 'Số điện thoại không được để trống';
  }
  if (!/^\d+$/.test(phone)) {
    return 'Số điện thoại chỉ được chứa số';
  }
  if (phone.length < 8 || phone.length > 15) {
    return 'Số điện thoại phải có từ 8-15 ký tự';
  }
  return null;
};

export const validatePostcode = (postcode) => {
  if (!postcode || postcode.trim().length === 0) {
    return null; // Optional field
  }
  if (!/^\d+$/.test(postcode)) {
    return 'Mã bưu điện chỉ được chứa số';
  }
  if (postcode.length < 5 || postcode.length > 10) {
    return 'Mã bưu điện phải có từ 5-10 ký tự';
  }
  return null;
};

export const validateOptionalText = (value, fieldName, minLength = 4, maxLength = 40) => {
  if (!value || value.trim().length === 0) {
    return null; // Optional field
  }
  if (value.length < minLength || value.length > maxLength) {
    return `${fieldName} phải có từ ${minLength}-${maxLength} ký tự`;
  }
  return null;
};

export const validateDate = (date) => {
  if (!date) {
    return null; // Optional field
  }
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(date)) {
    return 'Ngày sinh phải có định dạng yyyy-MM-dd';
  }
  const dateObj = new Date(date);
  if (isNaN(dateObj.getTime())) {
    return 'Ngày sinh không hợp lệ';
  }
  return null;
};

