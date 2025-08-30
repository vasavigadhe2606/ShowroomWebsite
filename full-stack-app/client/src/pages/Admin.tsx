import React, { useState } from 'react';
import LoginForm from '../components/LoginForm';
import CarForm from '../components/CarForm';

const Admin: React.FC = () => {
  const [token, setToken] = useState('');
  const [role, setRole] = useState('');

  if (!token || role !== 'admin') {
    return <LoginForm onLogin={(t, r) => { setToken(t); setRole(r); }} />;
  }

  return (
    <div>
      <h2>Admin Panel</h2>
      <CarForm token={token} onSuccess={() => alert('Car added!')} />
    </div>
  );
};

export default Admin;