
const db = require('../config/db');

// 1. Get all modules
const getAllModules = (callback) => {
    const sql = "SELECT * FROM modules";

    db.query(sql, (err, result) => {
        callback(err, result);
    });
};

// 2. Get module by ID
const getModuleById = (moduleId, callback) => {
    const sql = "SELECT * FROM modules WHERE moduleId = ?";

    db.query(sql, [moduleId], (err, result) => {
        if (err) return callback(err, null);

        callback(null, result.length > 0 ? result[0] : null);
    });
};

// 3. Get modules by course
const getModulesByCourse = (courseId, callback) => {
    const sql = "SELECT * FROM modules WHERE courseId = ?";

    db.query(sql, [courseId], (err, result) => {
        callback(err, result);
    });
};

// 4. Create module
const createModule = (
    courseId,
    moduleName,
    description,
    plannedHours,
    callback
) => {
    const sql = `INSERT INTO modules
    (courseId, moduleName, description, plannedHours)
    VALUES (?, ?, ?, ?)`;

    const values = [
        courseId,
        moduleName,
        description,
        plannedHours
    ];

    db.query(sql, values, (err, result) => {
        if (err) return callback(err, null);

        callback(null, result.insertId);
    });
};

// 5. Update module
const updateModule = (
    moduleId,
    moduleName,
    description,
    plannedHours,
    callback
) => {
    const sql = `UPDATE modules
    SET moduleName = ?,
        description = ?,
        plannedHours = ?
    WHERE moduleId = ?`;

    const values = [
        moduleName,
        description,
        plannedHours,
        moduleId
    ];

    db.query(sql, values, (err, result) => {
        if (err) return callback(err, null);

        callback(null, result.affectedRows);
    });
};

// 6. Update module status
const updateModuleStatus = (moduleId, status, callback) => {
    const sql = "UPDATE modules SET status = ? WHERE moduleId = ?";

    db.query(sql, [status, moduleId], (err, result) => {
        if (err) return callback(err, null);

        callback(null, result.affectedRows);
    });
};

// 7. Delete module
const deleteModule = (moduleId, callback) => {
    const sql = "DELETE FROM modules WHERE moduleId = ?";

    db.query(sql, [moduleId], (err, result) => {
        if (err) return callback(err, null);

        callback(null, result.affectedRows);
    });
};

// Export all functions
module.exports = {
    getAllModules,
    getModuleById,
    getModulesByCourse,
    createModule,
    updateModule,
    updateModuleStatus,
    deleteModule
};
