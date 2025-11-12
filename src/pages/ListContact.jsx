import { useState, useEffect, useCallback } from 'react';
import { Table, Button, Space, message, Popconfirm, Card, Typography } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, LogoutOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../utils/api';
import { getAuthToken, clearAuthData } from '../utils/storage';

const { Title } = Typography;

const ListContact = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleAuthError = useCallback(() => {
    clearAuthData();
    message.error('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.');
    navigate('/login');
  }, [navigate]);

  const mapContacts = (items = []) =>
    items.map((item) => ({
      id: item.id,
      firstName: item.first_name,
      lastName: item.last_name,
      phone: item.phone_number,
      email: item.email,
      city: item.city,
    }));

  const loadContacts = useCallback(async (showLoader = true) => {
    const token = getAuthToken();
    if (!token) {
      handleAuthError();
      return;
    }

    if (showLoader) {
      setLoading(true);
    }

    try {
      const response = await apiRequest('/api/contacts', { token });
      setContacts(mapContacts(response?.data));
    } catch (error) {
      if (error.status === 401) {
        handleAuthError();
      } else {
        message.error(error.message || 'Có lỗi xảy ra khi tải danh sách liên hệ');
      }
    } finally {
      if (showLoader) {
        setLoading(false);
      }
    }
  }
  , [handleAuthError]);

  useEffect(() => {
    loadContacts();
  }, [loadContacts]);

  const handleDelete = async (id) => {
    const token = getAuthToken();
    if (!token) {
      handleAuthError();
      return;
    }

    setLoading(true);
    try {
      const response = await apiRequest(`/api/contacts/${id}`, {
        method: 'DELETE',
        token,
      });
      message.success(response?.message || 'Xóa liên hệ thành công');
      await loadContacts(false);
    } catch (error) {
      if (error.status === 401) {
        handleAuthError();
      } else {
        message.error(error.message || 'Có lỗi xảy ra khi xóa liên hệ');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    clearAuthData();
    message.success('Đăng xuất thành công');
    navigate('/login');
  };

  const columns = [
    {
      title: 'Họ',
      dataIndex: 'lastName',
      key: 'lastName',
    },
    {
      title: 'Tên',
      dataIndex: 'firstName',
      key: 'firstName',
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Thành phố',
      dataIndex: 'city',
      key: 'city',
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={() => navigate(`/contacts/edit/${record.id}`)}
          >
            Sửa
          </Button>
          <Popconfirm
            title="Xóa liên hệ"
            description="Bạn có chắc chắn muốn xóa liên hệ này?"
            onConfirm={(e) => {
              e?.stopPropagation?.();
              handleDelete(record.id);
            }}
            okText="Xóa"
            cancelText="Hủy"
            onPopupClick={e => e.stopPropagation()}
          >
            <Button
              type="primary"
              danger
              icon={<DeleteOutlined />}
              onClick={e => e.stopPropagation()}
            >
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px', minHeight: '100vh', background: '#f0f2f5' }}>
      <Card>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Title level={2} style={{ margin: 0 }}>
              Danh Sách Liên Hệ
            </Title>
            <Space>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                size="large"
                onClick={() => navigate('/contacts/add')}
              >
                Thêm Liên Hệ
              </Button>
              <Button
                icon={<LogoutOutlined />}
                size="large"
                onClick={handleLogout}
              >
                Đăng Xuất
              </Button>
            </Space>
          </div>

          <Table
            columns={columns}
            dataSource={contacts}
            rowKey="id"
            loading={loading}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showTotal: (total) => `Tổng ${total} liên hệ`,
            }}
            onRow={(record) => ({
              onClick: () => navigate(`/contacts/edit/${record.id}`),
              style: { cursor: 'pointer' },
            })}
          />
        </Space>
      </Card>
    </div>
  );
};

export default ListContact;

