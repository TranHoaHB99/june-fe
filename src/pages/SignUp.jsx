import { useState } from 'react';
import { Form, Input, Button, message, Card, Typography, Space } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { useNavigate, Link } from 'react-router-dom';
import { saveUser, findUserByEmail } from '../utils/storage';
import { validateEmail, validatePassword, validateName } from '../utils/validation';

const { Title } = Typography;

const SignUp = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = async (values) => {
    setLoading(true);
    try {
      // Check if email already exists
      const existingUser = findUserByEmail(values.email);
      if (existingUser) {
        message.error('Email này đã được đăng ký. Vui lòng sử dụng email khác.');
        setLoading(false);
        return;
      }

      // Save user
      const user = {
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        password: values.password, // In production, hash the password
      };
      saveUser(user);
      message.success('Đăng ký thành công! Vui lòng đăng nhập.');
      navigate('/login');
    } catch (error) {
      message.error('Có lỗi xảy ra. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    }}>
      <Card style={{ width: '100%', maxWidth: 450, boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <Title level={2} style={{ textAlign: 'center', marginBottom: 0 }}>
            Đăng Ký
          </Title>
          
          <Form
            form={form}
            name="signup"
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
                    const error = validateName(value);
                    return error ? Promise.reject(new Error(error)) : Promise.resolve();
                  },
                },
              ]}
            >
              <Input 
                prefix={<UserOutlined />} 
                placeholder="Nhập tên của bạn"
              />
            </Form.Item>

            <Form.Item
              name="lastName"
              label="Họ"
              rules={[
                { required: true, message: 'Vui lòng nhập họ' },
                {
                  validator: (_, value) => {
                    const error = validateName(value);
                    return error ? Promise.reject(new Error(error)) : Promise.resolve();
                  },
                },
              ]}
            >
              <Input 
                prefix={<UserOutlined />} 
                placeholder="Nhập họ của bạn"
              />
            </Form.Item>

            <Form.Item
              name="email"
              label="Email"
              rules={[
                { required: true, message: 'Vui lòng nhập email' },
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
              <Input 
                prefix={<MailOutlined />} 
                placeholder="Nhập email của bạn"
                type="email"
              />
            </Form.Item>

            <Form.Item
              name="password"
              label="Mật khẩu"
              rules={[
                { required: true, message: 'Vui lòng nhập mật khẩu' },
                {
                  validator: (_, value) => {
                    if (!value) return Promise.resolve();
                    const error = validatePassword(value);
                    return error ? Promise.reject(new Error(error)) : Promise.resolve();
                  },
                },
              ]}
            >
              <Input.Password 
                prefix={<LockOutlined />} 
                placeholder="Nhập mật khẩu"
              />
            </Form.Item>

            <Form.Item
              name="confirmPassword"
              label="Xác nhận mật khẩu"
              dependencies={['password']}
              rules={[
                { required: true, message: 'Vui lòng xác nhận mật khẩu' },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('password') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('Mật khẩu xác nhận không khớp'));
                  },
                }),
              ]}
            >
              <Input.Password 
                prefix={<LockOutlined />} 
                placeholder="Nhập lại mật khẩu"
              />
            </Form.Item>

            <Form.Item>
              <Button 
                type="primary" 
                htmlType="submit" 
                block 
                loading={loading}
                style={{ height: '45px', fontSize: '16px' }}
              >
                Đăng Ký
              </Button>
            </Form.Item>
          </Form>

          <div style={{ textAlign: 'center' }}>
            <span>Đã có tài khoản? </span>
            <Link to="/login">Đăng nhập ngay</Link>
          </div>
        </Space>
      </Card>
    </div>
  );
};

export default SignUp;

