import { useState } from 'react';
import { Form, Input, Button, message, Card, Typography, Space } from 'antd';
import { MailOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate, Link } from 'react-router-dom';
import { findUserByEmail, setCurrentUser } from '../utils/storage';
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

      // Find user by email
      const user = findUserByEmail(values.email);
      if (!user) {
        message.error('Email chưa được đăng ký. Vui lòng đăng ký trước.');
        setLoading(false);
        return;
      }

      // Check password
      if (user.password !== values.password) {
        message.error('Mật khẩu không chính xác');
        setLoading(false);
        return;
      }

      // Set current user and navigate
      setCurrentUser(user);
      message.success('Đăng nhập thành công!');
      navigate('/contacts');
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

