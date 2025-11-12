import { useState, useEffect } from 'react';
import { Form, Input, Button, message, Card, Typography, Space, DatePicker } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useNavigate, useParams } from 'react-router-dom';
import dayjs from 'dayjs';
import { apiRequest } from '../utils/api';
import { getAuthToken, clearAuthData } from '../utils/storage';
import {
  validateEmail,
  validateName,
  validatePhone,
  validatePostcode,
  validateOptionalText,
  validateDate,
} from '../utils/validation';

const { Title } = Typography;

const AddEditContact = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  useEffect(() => {
    const fetchContact = async () => {
      if (!isEdit) return;

      const token = getAuthToken();
      if (!token) {
        message.error('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.');
        navigate('/login');
        return;
      }

      setLoading(true);
      try {
        const response = await apiRequest(`/api/contacts/${id}`, {
          token,
        });

        const contact = response?.data;

        if (!contact) {
          throw new Error('Không tìm thấy liên hệ');
        }

        form.setFieldsValue({
          firstName: contact.first_name,
          lastName: contact.last_name,
          phone: contact.phone_number,
          email: contact.email || '',
          streetAddress: contact.street_address || '',
          city: contact.city || '',
          state: contact.state_province || '',
          country: contact.country || '',
          postcode: contact.postcode || '',
          dob: contact.dob ? dayjs(contact.dob) : null,
        });
      } catch (error) {
        if (error.status === 401) {
          clearAuthData();
          message.error('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.');
          navigate('/login');
        } else {
          message.error(error.message || 'Không thể tải thông tin liên hệ.');
          navigate('/contacts');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchContact();
  }, [id, isEdit, form, navigate]);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const token = getAuthToken();
      if (!token) {
        message.error('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.');
        navigate('/login');
        return;
      }

      const contactData = {
        first_name: values.firstName,
        last_name: values.lastName,
        phone_number: values.phone,
        email: values.email || undefined,
        street_address: values.streetAddress || undefined,
        city: values.city || undefined,
        state_province: values.state || undefined,
        country: values.country || undefined,
        postcode: values.postcode || undefined,
        dob: values.dob ? values.dob.format('YYYY-MM-DD') : undefined,
      };

      if (isEdit) {
        const response = await apiRequest(`/api/contacts/${id}`, {
          method: 'PUT',
          data: contactData,
          token,
        });
        message.success(response?.message || 'Cập nhật liên hệ thành công');
      } else {
        const response = await apiRequest('/api/contacts', {
          method: 'POST',
          data: contactData,
          token,
        });
        message.success(response?.message || 'Thêm liên hệ thành công');
      }
      navigate('/contacts');
    } catch (error) {
      if (error.status === 401) {
        clearAuthData();
        message.error('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.');
        navigate('/login');
      } else {
        message.error(error.message || 'Có lỗi xảy ra. Vui lòng thử lại.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '24px', minHeight: '100vh', background: '#f0f2f5' }}>
      <Card style={{ maxWidth: 800, margin: '0 auto' }}>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Button
              icon={<ArrowLeftOutlined />}
              onClick={() => navigate('/contacts')}
            >
              Quay lại
            </Button>
            <Title level={2} style={{ margin: 0 }}>
              {isEdit ? 'Sửa Liên Hệ' : 'Thêm Liên Hệ'}
            </Title>
          </div>

          <Form
            form={form}
            name="contact"
            onFinish={onFinish}
            layout="vertical"
            size="large"
          >
            <Form.Item
              name="firstName"
              label="Tên"
              rules={[
                { required: true, message: 'Vui lòng nhập tên' },
                {
                  validator: (_, value) => {
                    if (!value) return Promise.resolve();
                    const error = validateName(value);
                    if (error) return Promise.reject(new Error(error));
                    if (value.length > 20) {
                      return Promise.reject(new Error('Tên không được vượt quá 20 ký tự'));
                    }
                    return Promise.resolve();
                  },
                },
              ]}
            >
              <Input placeholder="Nhập tên" />
            </Form.Item>

            <Form.Item
              name="lastName"
              label="Họ"
              rules={[
                { required: true, message: 'Vui lòng nhập họ' },
                {
                  validator: (_, value) => {
                    if (!value) return Promise.resolve();
                    const error = validateName(value);
                    if (error) return Promise.reject(new Error(error));
                    if (value.length > 20) {
                      return Promise.reject(new Error('Họ không được vượt quá 20 ký tự'));
                    }
                    return Promise.resolve();
                  },
                },
              ]}
            >
              <Input placeholder="Nhập họ" />
            </Form.Item>

            <Form.Item
              name="phone"
              label="Số điện thoại"
              rules={[
                { required: true, message: 'Vui lòng nhập số điện thoại' },
                {
                  validator: (_, value) => {
                    if (!value) return Promise.resolve();
                    const error = validatePhone(value);
                    return error ? Promise.reject(new Error(error)) : Promise.resolve();
                  },
                },
              ]}
            >
              <Input placeholder="Nhập số điện thoại" />
            </Form.Item>

            <Form.Item
              name="email"
              label="Email"
              rules={[
                {
                  validator: (_, value) => {
                    if (!value) return Promise.resolve();
                    if (!validateEmail(value)) {
                      return Promise.reject(new Error('Email không đúng định dạng'));
                    }
                    return Promise.resolve();
                  },
                },
              ]}
            >
              <Input placeholder="Nhập email (tùy chọn)" type="email" />
            </Form.Item>

            <Form.Item
              name="streetAddress"
              label="Địa chỉ đường"
              rules={[
                {
                  validator: (_, value) => {
                    if (!value) return Promise.resolve();
                    const error = validateOptionalText(value, 'Địa chỉ đường', 4, 40);
                    return error ? Promise.reject(new Error(error)) : Promise.resolve();
                  },
                },
              ]}
            >
              <Input placeholder="Nhập địa chỉ đường (tùy chọn)" />
            </Form.Item>

            <Form.Item
              name="city"
              label="Thành phố"
              rules={[
                {
                  validator: (_, value) => {
                    if (!value) return Promise.resolve();
                    const error = validateOptionalText(value, 'Thành phố', 4, 40);
                    return error ? Promise.reject(new Error(error)) : Promise.resolve();
                  },
                },
              ]}
            >
              <Input placeholder="Nhập thành phố (tùy chọn)" />
            </Form.Item>

            <Form.Item
              name="state"
              label="Tỉnh/Thành phố"
              rules={[
                {
                  validator: (_, value) => {
                    if (!value) return Promise.resolve();
                    const error = validateOptionalText(value, 'Tỉnh/Thành phố', 4, 40);
                    return error ? Promise.reject(new Error(error)) : Promise.resolve();
                  },
                },
              ]}
            >
              <Input placeholder="Nhập tỉnh/thành phố (tùy chọn)" />
            </Form.Item>

            <Form.Item
              name="country"
              label="Quốc gia"
              rules={[
                {
                  validator: (_, value) => {
                    if (!value) return Promise.resolve();
                    const error = validateOptionalText(value, 'Quốc gia', 4, 40);
                    return error ? Promise.reject(new Error(error)) : Promise.resolve();
                  },
                },
              ]}
            >
              <Input placeholder="Nhập quốc gia (tùy chọn)" />
            </Form.Item>

            <Form.Item
              name="postcode"
              label="Mã bưu điện"
              rules={[
                {
                  validator: (_, value) => {
                    if (!value) return Promise.resolve();
                    const error = validatePostcode(value);
                    return error ? Promise.reject(new Error(error)) : Promise.resolve();
                  },
                },
              ]}
            >
              <Input placeholder="Nhập mã bưu điện (tùy chọn)" />
            </Form.Item>

            <Form.Item
              name="dob"
              label="Ngày sinh"
              rules={[
                {
                  validator: (_, value) => {
                    if (!value) return Promise.resolve();
                    const dateStr = value.format('YYYY-MM-DD');
                    const error = validateDate(dateStr);
                    return error ? Promise.reject(new Error(error)) : Promise.resolve();
                  },
                },
              ]}
            >
              <DatePicker
                style={{ width: '100%' }}
                format="YYYY-MM-DD"
                placeholder="Chọn ngày sinh (tùy chọn)"
              />
            </Form.Item>

            <Form.Item>
              <Space>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  style={{ height: '45px', fontSize: '16px', minWidth: '120px' }}
                >
                  {isEdit ? 'Cập nhật' : 'Thêm'}
                </Button>
                <Button
                  onClick={() => navigate('/contacts')}
                  style={{ height: '45px', fontSize: '16px' }}
                >
                  Hủy
                </Button>
              </Space>
            </Form.Item>
          </Form>
        </Space>
      </Card>
    </div>
  );
};

export default AddEditContact;

