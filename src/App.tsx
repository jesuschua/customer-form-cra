import React from 'react';
import { Route, Routes } from 'react-router-dom';
import './App.css';
import CustomerFormPage from './pages/CustomerFormPage';
import HomePage from './pages/HomePage';
import OrderStubPage from './pages/OrderStubPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/customers/new" element={<CustomerFormPage />} />
      <Route path="/orders/new" element={<OrderStubPage />} />
    </Routes>
  );
}

export default App;
