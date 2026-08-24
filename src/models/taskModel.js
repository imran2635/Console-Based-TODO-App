const pool = require('../config/db');

async function createTask(userId, title, description, dueDate, priority) {
  const [result] = await pool.execute(
    'INSERT INTO tasks (userId, title, description, dueDate, priority) VALUES (?, ?, ?, ?, ?)',
    [userId, title, description || null, dueDate || null, priority]
  );
  return result.insertId;
}

async function getTaskById(taskId, userId) {
  const [rows] = await pool.execute(
    'SELECT * FROM tasks WHERE id = ? AND userId = ?',
    [taskId, userId]
  );
  return rows[0] || null;
}

async function getAllTasks(userId) {
  const [rows] = await pool.execute(
    'SELECT * FROM tasks WHERE userId = ? ORDER BY createdAt DESC',
    [userId]
  );
  return rows;
}

async function updateTask(taskId, userId, title, description, dueDate, priority, status) {
  await pool.execute(
    'UPDATE tasks SET title = ?, description = ?, dueDate = ?, priority = ?, status = ?, updatedAt = NOW() WHERE id = ? AND userId = ?',
    [title, description || null, dueDate || null, priority, status, taskId, userId]
  );
}

async function deleteTask(taskId, userId) {
  const [result] = await pool.execute(
    'DELETE FROM tasks WHERE id = ? AND userId = ?',
    [taskId, userId]
  );
  return result.affectedRows > 0;
}

async function searchTasks(userId, keyword) {
  const like = `%${keyword}%`;
  const [rows] = await pool.execute(
    'SELECT * FROM tasks WHERE userId = ? AND (title LIKE ? OR description LIKE ?)',
    [userId, like, like]
  );
  return rows;
}

module.exports = { createTask, getTaskById, getAllTasks, updateTask, deleteTask, searchTasks };
