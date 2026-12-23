
const db = require('../config/db');

// 1. Get all users
function getAllUsers(callback) {
    const sql = "SELECT * FROM users";

    db.query(sql, callback);
}

// 2. Get user by ID
function getUserById(userId, callback) {
    const sql = "SELECT * FROM users WHERE userId = ?";

    db.query(sql, [userId], (err, result) => {
        if (err) return callback(err, null);

        callback(null, result.length > 0 ? result[0] : null);
    });
}

// 3. Get user by Email
function getUserByEmail(email, callback) {
    const sql = "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email], (err, result) => {
        if (err) return callback(err, null);

        callback(null, result.length > 0 ? result[0] : null);
    });
}

// 4. Create new user
function createUser(name, email, password, phone, designation, role, callback) {
    const sql = `
        INSERT INTO users
        (name, email, password, phone, designation, role)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(sql,
        [name, email, password, phone, designation, role],
        (err, result) => {
            if (err) return callback(err, null);

            callback(null, result.insertId);
        }
    );
}

// 5. Update user details
function updateUser(userId, name, phone, designation, callback) {
    const sql = `
        UPDATE users
        SET name = ?, phone = ?, designation = ?
        WHERE userId = ?
    `;

    db.query(sql, [name, phone, designation, userId], callback);
}

// 6. Update user status
function updateUserStatus(userId, status, callback) {
    const sql = "UPDATE users SET status = ? WHERE userId = ?";

    db.query(sql, [status, userId], callback);
}

// 7. Delete user
function deleteUser(userId, callback) {
    const sql = "DELETE FROM users WHERE userId = ?";

    db.query(sql, [userId], callback);
}

// Export all functions
module.exports = {
    getAllUsers,
    getUserById,
    getUserByEmail,
    createUser,
    updateUser,
    updateUserStatus,
    deleteUser
};
