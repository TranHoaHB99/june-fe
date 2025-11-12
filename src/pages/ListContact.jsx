import { useState, useEffect } from 'react';
import { Table, Button, Space, message, Popconfirm, Card, Typography } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, LogoutOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { getContacts, deleteContact, clearCurrentUser } from '../utils/storage';

const { Title } = Typography;

const ListContact = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = () => {
    const allContacts = getContacts();
    setContacts(allContacts);
  };

  const handleDelete = (id) => {
    setLoading(true);
    try {
      deleteContact(id);
      message.success('Xóa liên hệ thành công');
      loadContacts();
    } catch (error) {
      message.error('Có lỗi xảy ra khi xóa liên hệ');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    clearCurrentUser();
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
            onConfirm={() => handleDelete(record.id)}
            okText="Xóa"
            cancelText="Hủy"
          >
            <Button
              type="primary"
              danger
              icon={<DeleteOutlined />}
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

