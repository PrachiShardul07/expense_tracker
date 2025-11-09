import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ExpenseList from '../components/ExpenseList';
import Header from '../components/Header';
import AddExpenseForm from '../components/AddExpenseForm';
import SummaryChart from '../components/SummaryChart';


export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);

  const fetchExpenses = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/expenses', {
        headers: { Authorization: 'Bearer ' + localStorage.getItem('token') },
      });
      setExpenses(res.data);
    } catch (e) {
      console.error(e);
      setExpenses([]); 
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="text-lg font-semibold mb-2">Add Expense</h3>
            <AddExpenseForm onAdd={fetchExpenses} />
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-4 rounded-xl shadow">
            <SummaryChart data={expenses} />
          </div>

          <div className="bg-white p-4 rounded-xl shadow">
            <ExpenseList expenses={expenses} onChange={fetchExpenses} />
          </div>
        </div>
      </div>
    </div>
  );
}
