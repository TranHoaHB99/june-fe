import { useState, useEffect } from 'react';
import { Form, Input, Button, message, Card, Typography, Space, DatePicker } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useNavigate, useParams } from 'react-router-dom';
import dayjs from 'dayjs';
import {
  getContactById,
  addContact,
  updateContact,
} from '../utils/storage';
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
    if (isEdit) {
      const contact = getContactById(id);
      if (contact) {
        form.setFieldsValue({
          ...contact,
          dob: contact.dob ? dayjs(contact.dob) : null,
        });
      } else {
        message.error('Không tìm thấy liên hệ');
        navigate('/contacts');
      }
    }
  }, [id, isEdit, form, navigate]);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const contactData = {
        ...values,
        dob: values.dob ? values.dob.format('YYYY-MM-DD') : '',
      };

      if (isEdit) {
        updateContact(id, contactData);
        message.success('Cập nhật liên hệ thành công');
      } else {
        addContact(contactData);
        message.success('Thêm liên hệ thành công');
      }
      navigate('/contacts');
    } catch (error) {
      message.error('Có lỗi xảy ra. Vui lòng thử lại.');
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

