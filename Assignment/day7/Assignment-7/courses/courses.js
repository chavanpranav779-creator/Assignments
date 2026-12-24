
const db = require('../config/db');

// 1. Get all courses
const getAllCourses = (callback) => {
    const sql = "SELECT * FROM courses";

    db.query(sql, (err, result) => {
        callback(err, result);
    });
};

// 2. Get course by ID
const getCourseById = (courseId, callback) => {
    const sql = "SELECT * FROM courses WHERE courseId = ?";

    db.query(sql, [courseId], (err, result) => {
        if (err) return callback(err, null);

        callback(null, result.length > 0 ? result[0] : null);
    });
};

// 3. Create course
const createCourse = (
    courseName,
    description,
    startDate,
    endDate,
    totalPlannedHours,
    callback
) => {
    const sql = `INSERT INTO courses
    (courseName, description, startDate, endDate, totalPlannedHours)
    VALUES (?, ?, ?, ?, ?)`;

    const values = [
        courseName,
        description,
        startDate,
        endDate,
        totalPlannedHours
    ];

    db.query(sql, values, (err, result) => {
        if (err) return callback(err, null);

        callback(null, result.insertId);
    });
};

// 4. Update course
const updateCourse = (
    courseId,
    courseName,
    description,
    startDate,
    endDate,
    totalPlannedHours,
    callback
) => {
    const sql = `UPDATE courses
    SET courseName = ?,
        description = ?,
        startDate = ?,
        endDate = ?,
        totalPlannedHours = ?
    WHERE courseId = ?`;

    const values = [
        courseName,
        description,
        startDate,
        endDate,
        totalPlannedHours,
        courseId
    ];

    db.query(sql, values, (err, result) => {
        if (err) return callback(err, null);

        callback(null, result.affectedRows);
    });
};

// 5. Update course status
const updateCourseStatus = (courseId, status, callback) => {
    const sql = "UPDATE courses SET status = ? WHERE courseId = ?";

    db.query(sql, [status, courseId], (err, result) => {
        if (err) return callback(err, null);

        callback(null, result.affectedRows);
    });
};

// 6. Delete course
const deleteCourse = (courseId, callback) => {
    const sql = "DELETE FROM courses WHERE courseId = ?";

    db.query(sql, [courseId], (err, result) => {
        if (err) return callback(err, null);

        callback(null, result.affectedRows);
    });
};

// 7. Get courses by status
const getCoursesByStatus = (status, callback) => {
    const sql = "SELECT * FROM courses WHERE status = ?";

    db.query(sql, [status], (err, result) => {
        callback(err, result);
    });
};

// Export all functions
module.exports = {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    updateCourseStatus,
    deleteCourse,
    getCoursesByStatus
};
