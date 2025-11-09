import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function ExpenseList() {
  const [expenses, setExpenses] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    date: '',
    description: '',
  });

  
  const fetchExpenses = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/expenses', {
        headers: { Authorization: 'Bearer ' + localStorage.getItem('token') },
      });
      setExpenses(res.data);
    } catch (err) {
      console.error('Error fetching expenses:', err);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

 
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this expense?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/expenses/${id}`, {
        headers: { Authorization: 'Bearer ' + localStorage.getItem('token') },
      });
      fetchExpenses();
    } catch (err) {
      alert('Could not delete expense');
    }
  };

  
  const handleEdit = (expense) => {
    setEditingExpense(expense._id);
    setFormData({
      title: expense.title,
      amount: expense.amount,
      date: expense.date.split('T')[0],
      description: expense.description || '',
    });
    setIsEditing(true);
  };


  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://localhost:5000/api/expenses/${editingExpense}`,
        formData,
        {
          headers: { Authorization: 'Bearer ' + localStorage.getItem('token') },
        }
      );
      alert('Expense updated successfully!');
      setIsEditing(false);
      setEditingExpense(null);
      fetchExpenses();
    } catch (err) {
      alert('Error updating expense');
    }
  };

  
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  
  const handleCancel = () => {
    setIsEditing(false);
    setEditingExpense(null);
  };

  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-2xl">
        
        {isEditing ? (
          <>
            <h2 className="text-2xl font-semibold mb-6 text-center">
              Update Expense
            </h2>

            <form onSubmit={handleUpdate} className="space-y-4">
             
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Expense Name:
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full border rounded p-2"
                  placeholder="Enter expense title"
                  required
                />
              </div>

             
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Amount:
                </label>
                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  className="w-full border rounded p-2"
                  placeholder="Enter amount"
                  required
                />
              </div>

             
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date:
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full border rounded p-2"
                  required
                />
              </div>

            
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description:
                </label>
                <textarea
                  name="description"
                  rows="3"
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full border rounded p-2"
                  placeholder="Enter description"
                ></textarea>
              </div>

              <div className="flex justify-center gap-4 mt-4">
                <button
                  type="submit"
                  className="bg-green-600 hover:bg-green-700 text-white py-2 px-6 rounded"
                >
                  Update Expense
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="bg-gray-400 hover:bg-gray-500 text-white py-2 px-6 rounded"
                >
                  Cancel
                </button>
              </div>
            </form>
          </>
        ) : (
          <>
          
            <h2 className="text-2xl font-semibold mb-6 text-center">
              Expense List
            </h2>

            {expenses.length === 0 ? (
              <p className="text-gray-500 text-center">
                No expenses added yet.
              </p>
            ) : (
              <div className="space-y-4">
                {expenses.map((expense) => (
                  <div
                    key={expense._id}
                    className="border-b pb-3 flex justify-between items-start"
                  >
                    <div>
                      <div className="text-green-700 font-semibold text-lg">
                        {expense.title}
                      </div>
                      <div className="text-sm text-gray-700 mt-1">
                        <strong>Amount:</strong> ₹{expense.amount}
                      </div>
                      <div className="text-sm text-gray-700">
                        <strong>Date:</strong>{' '}
                        {new Date(expense.date).toISOString().split('T')[0]}
                      </div>
                      <div className="text-sm text-gray-600">
                        {expense.description || '—'}
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <button
                        onClick={() => handleEdit(expense)}
                        className="text-blue-600 hover:underline text-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(expense._id)}
                        className="text-red-500 hover:underline text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
