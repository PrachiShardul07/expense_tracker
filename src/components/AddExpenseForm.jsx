import React, { useState } from 'react';
import axios from 'axios';

export default function AddExpenseForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food'); 
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');

  const categories = ['Food', 'Travel', 'Shopping', 'Bills', 'Salary', 'Other'];

  const submit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        'http://localhost:5000/api/expenses',
        { title, amount, category, date, description }, 
        {
          headers: {
            Authorization: 'Bearer ' + localStorage.getItem('token'),
          },
        }
      );

      setTitle('');
      setAmount('');
      setCategory('Food');
      setDate('');
      setDescription('');
      if (onAdd) onAdd();
      alert('Expense added successfully!');
    } catch (err) {
      console.error('Add expense error:', err.response?.data || err.message);
      alert('Could not add expense');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-2xl">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Add New Expense
        </h2>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Expense Name:
            </label>
            <input
              type="text"
              className="w-full border rounded p-2"
              placeholder="Enter expense title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Amount:
            </label>
            <input
              type="number"
              className="w-full border rounded p-2"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category:
            </label>
            <select
              className="w-full border rounded p-2"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date:
            </label>
            <input
              type="date"
              className="w-full border rounded p-2"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description:
            </label>
            <textarea
              className="w-full border rounded p-2"
              placeholder="Enter description"
              rows="3"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded"
          >
            Add Expense
          </button>
        </form>
      </div>
    </div>
  );
}
