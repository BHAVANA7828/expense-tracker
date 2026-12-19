import { useEffect, useState } from 'react';

import {
  fetchExpenses,
  createExpense,
  updateExpense,
  deleteExpense
} from './api';

import './App.css';

const CATEGORIES = [
  'Food',
  'Travel',
  'Bills',
  'Shopping',
  'Other'
];

function App() {

  const [expenses, setExpenses] = useState([]);

  const [form, setForm] = useState({
    title: '',
    amount: '',
    category: 'Food',
    date: ''
  });

  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState('All');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Load expenses
  const loadExpenses = async () => {
    try {
      setLoading(true);

      const { data } = await fetchExpenses();

      setExpenses(Array.isArray(data) ? data : data.expenses || []);

      setError('');

    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to load expenses'
      );
    } finally {
      setLoading(false);
    }
  };

  // Load data when page opens
  useEffect(() => {
    loadExpenses();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Add or update expense
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');

    if (!form.title.trim()) {
      setError('Please enter expense title');
      return;
    }

    if (!form.amount || Number(form.amount) <= 0) {
      setError('Amount must be greater than zero');
      return;
    }

    const payload = {
      title: form.title.trim(),
      amount: Number(form.amount),
      category: form.category,
      date: form.date || new Date().toISOString().split('T')[0]
    };

    try {

      if (editingId) {
        await updateExpense(editingId, payload);
      } else {
        await createExpense(payload);
      }

      setForm({
        title: '',
        amount: '',
        category: 'Food',
        date: ''
      });

      setEditingId(null);

      await loadExpenses();

    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to save expense'
      );
    }
  };

  // Edit expense
  const handleEdit = (expense) => {

    setForm({
      title: expense.title,
      amount: expense.amount,
      category: expense.category,
      date: expense.date?.slice(0, 10) || ''
    });

    setEditingId(expense._id || expense.id);

    setError('');
  };

  // Cancel editing
  const handleCancel = () => {

    setForm({
      title: '',
      amount: '',
      category: 'Food',
      date: ''
    });

    setEditingId(null);
    setError('');
  };

  // Delete expense
  const handleDelete = async (id) => {

    if (!window.confirm('Are you sure you want to delete this expense?')) {
      return;
    }

    try {

      await deleteExpense(id);

      if (editingId === id) {
        handleCancel();
      }

      await loadExpenses();

    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to delete expense'
      );
    }
  };

  // Filter expenses
  const filteredExpenses = expenses.filter((expense) => {

    if (filter === 'All') {
      return true;
    }

    return expense.category === filter;
  });

  // Calculate total
  const total = filteredExpenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  return (

    <div className="container">

      <header className="header">
        <h1>Expense Tracker</h1>
        <p>Manage your daily expenses easily</p>
      </header>

      {error && (
        <div className="error-banner">
          {error}
        </div>
      )}

      {/* Expense Form */}

      <section className="form-section">

        <h2>
          {editingId ? 'Edit Expense' : 'Add New Expense'}
        </h2>

        <form className="expense-form" onSubmit={handleSubmit}>

          <input
            type="text"
            name="title"
            placeholder="Expense Title"
            value={form.title}
            onChange={handleChange}
          />

          <input
            type="number"
            name="amount"
            placeholder="Amount"
            min="0.01"
            step="0.01"
            value={form.amount}
            onChange={handleChange}
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >

            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}

          </select>

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
          />

          <button type="submit" className="add-btn">
            {editingId ? 'Update Expense' : 'Add Expense'}
          </button>

          {editingId && (
            <button
              type="button"
              className="cancel-btn"
              onClick={handleCancel}
            >
              Cancel
            </button>
          )}

        </form>

      </section>

      {/* Category Filter */}

      <section className="filter-section">

        <label>Filter by Category:</label>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >

          <option value="All">All</option>

          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}

        </select>

      </section>

      {/* Total Spending */}

      <section className="total-section">

        <h2>Total Spending</h2>

        <h1>₹{total.toFixed(2)}</h1>

      </section>

      {/* Expense Table */}

      <section className="table-section">

        <h2>Expense History</h2>

        {loading ? (

          <p className="loading">Loading expenses...</p>

        ) : filteredExpenses.length === 0 ? (

          <p className="empty">No expenses found.</p>

        ) : (

          <div className="table-wrapper">

            <table className="expense-table">

              <thead>

                <tr>
                  <th>Title</th>
                  <th>Amount</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>

              </thead>

              <tbody>

                {filteredExpenses.map((expense) => {

                  const id = expense._id || expense.id;

                  return (

                    <tr key={id}>

                      <td>{expense.title}</td>

                      <td>
                        ₹{Number(expense.amount).toFixed(2)}
                      </td>

                      <td>{expense.category}</td>

                      <td>
                        {expense.date
                          ? new Date(expense.date).toLocaleDateString('en-IN')
                          : '-'}
                      </td>

                      <td>

                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(expense)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(id)}
                        >
                          Delete
                        </button>

                      </td>

                    </tr>

                  );

                })}

              </tbody>

            </table>

          </div>

        )}

      </section>

      <footer>
        <p>Expense Tracker | MERN Stack Project</p>
      </footer>

    </div>

  );

}

export default App;