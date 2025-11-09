const Expense = require('../models/Expense');

exports.createExpense = async (req, res) => {
  try {
    const expense = await Expense.create({ ...req.body, user: req.user });
    res.json(expense);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user }).sort({ date: -1 });
    res.json(expenses);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.updateExpense = async (req, res) => {
  try {
    const exp = await Expense.findOneAndUpdate({ _id: req.params.id, user: req.user }, req.body, { new: true });
    res.json(exp);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.deleteExpense = async (req, res) => {
  try {
    await Expense.findOneAndDelete({ _id: req.params.id, user: req.user });
    res.json({ success: true });
  } catch (err) { res.status(500).json({ message: err.message }); }
};
