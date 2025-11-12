import { useState } from 'react';
import { Form, Input, Button, message, Card, Typography, Space } from 'antd';
import { MailOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate, Link } from 'react-router-dom';
import { apiRequest } from '../utils/api';
import { setAuthData } from '../utils/storage';
import { validateEmail } from '../utils/validation';

const { Title } = Typography;

const Login = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = async (values) => {
    setLoading(true);
    try {
      // Validate email format
      if (!validateEmail(values.email)) {
        message.error('Email không đúng định dạng');
        setLoading(false);
        return;
      }

      const response = await apiRequest('/api/auth/login', {
        method: 'POST',
        data: {
          email: values.email,
          password: values.password,
        },
      });

      const { user, token } = response?.data || {};

      if (!token || !user) {
        throw new Error('Dữ liệu đăng nhập không hợp lệ.');
      }

      setAuthData({ user, token });
      message.success(response?.message || 'Đăng nhập thành công!');
      navigate('/contacts');
    } catch (error) {
      message.error(error.message || 'Có lỗi xảy ra. Vui lòng thử lại.');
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
            Đăng Nhập
          </Title>
          
          <Form
            form={form}
            name="login"
            onFinish={onFinish}
            layout="vertical"
            size="large"
          >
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
              ]}
            >
              <Input.Password 
                prefix={<LockOutlined />} 
                placeholder="Nhập mật khẩu"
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
                Đăng Nhập
              </Button>
            </Form.Item>
          </Form>

          <div style={{ textAlign: 'center' }}>
            <span>Chưa có tài khoản? </span>
            <Link to="/signup">Đăng ký ngay</Link>
          </div>
        </Space>
      </Card>
    </div>
  );
};

export default Login;

