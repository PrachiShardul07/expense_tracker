
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Header() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div className="bg-white shadow rounded-lg max-w-5xl mx-auto mt-4 p-6 text-center">
      <h1 className="text-2xl font-semibold mb-3">Welcome to Expense Tracker</h1>

      
      <div className="flex justify-center gap-6 mb-3">
        <Link
          to="/add-expense"
          className="text-green-600 hover:text-green-700 font-medium"
        >
          Add Expense
        </Link>
        <Link
          to="/expense-list"
          className="text-green-600 hover:text-green-700 font-medium"
        >
          Expense List
        </Link>
      </div>

      <p className="text-sm text-gray-600">
        Track and manage your expenses effectively. Use the navigation links to
        add new expenses or view your expense history.
      </p>

      <button
        onClick={logout}
        className="mt-4 text-sm text-red-500 underline hover:text-red-600"
      >
        Logout
      </button>
    </div>
  );
}

