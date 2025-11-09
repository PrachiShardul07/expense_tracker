import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Auth from './pages/Auth';
import AddExpenseForm from './components/AddExpenseForm';
import ExpenseList from './components/ExpenseList';
import Dashboard from './pages/Dashboard'; // optional if you still use it

function PrivateRoute({ children }) {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
       
        <Route path="/" element={<Auth />} />

        
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        
        <Route
          path="/add-expense"
          element={
            <PrivateRoute>
              <div>
                <Header />
                <AddExpenseForm />
              </div>
            </PrivateRoute>
          }
        />

       
        <Route
          path="/expense-list"
          element={
            <PrivateRoute>
              <div>
                <Header />
                <ExpenseList />
              </div>
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
