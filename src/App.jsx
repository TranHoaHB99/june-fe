import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import viVN from 'antd/locale/vi_VN';
import SignUp from './pages/SignUp';
import Login from './pages/Login';
import ListContact from './pages/ListContact';
import AddEditContact from './pages/AddEditContact';
import { getCurrentUser } from './utils/storage';

// Protected Route component
const ProtectedRoute = ({ children }) => {
  const currentUser = getCurrentUser();
  return currentUser ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <ConfigProvider locale={viVN}>
      <BrowserRouter>
        <Routes>
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/contacts"
            element={
              <ProtectedRoute>
                <ListContact />
              </ProtectedRoute>
            }
          />
          <Route
            path="/contacts/add"
            element={
              <ProtectedRoute>
                <AddEditContact />
              </ProtectedRoute>
            }
          />
          <Route
            path="/contacts/edit/:id"
            element={
              <ProtectedRoute>
                <AddEditContact />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
}

export default App;

