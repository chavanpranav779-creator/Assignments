const { pool } = require("../config/db");

async function getAllUsers() {
  const [rows] = await pool.query(
    "SELECT user_id, name, email, phone, designation, role, status FROM users ORDER BY user_id"
  );
  return rows;
}

async function getUserById(userId) {
  const [rows] = await pool.execute(
    "SELECT user_id, name, email, phone, designation, role, status FROM users WHERE user_id = ?",
    [userId]
  );
  return rows[0] || null;
}

async function getUserByEmail(email) {
  const [rows] = await pool.execute(
    "SELECT user_id, name, email, phone, designation, role, status FROM users WHERE email = ?",
    [email]
  );
  return rows[0] || null;
}

async function createUser(data) {
  const { name, email, password, phone, designation, role } = data;
  const [result] = await pool.execute(
    "INSERT INTO users (name, email, password, phone, designation, role) VALUES (?, ?, ?, ?, ?, ?)",
    [name, email, password, phone || null, designation || null, role]
  );
  return result.insertId;
}

async function updateUser(userId, data) {
  const { name, phone, designation } = data;
  const [result] = await pool.execute(
    "UPDATE users SET name = ?, phone = ?, designation = ? WHERE user_id = ?",
    [name, phone || null, designation || null, userId]
  );
  return result.affectedRows;
}

async function updateUserStatus(userId, status) {
  const [result] = await pool.execute(
    "UPDATE users SET status = ? WHERE user_id = ?", [status, userId]
  );
  return result.affectedRows;
}

async function deleteUser(userId) {
  const [result] = await pool.execute("DELETE FROM users WHERE user_id = ?", [userId]);
  return result.affectedRows;
}

module.exports = {
  getAllUsers, getUserById, getUserByEmail, createUser,
  updateUser, updateUserStatus, deleteUser
};