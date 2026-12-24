const { pool } = require("../config/db");

async function getAllModules() {
  const [rows] = await pool.query("SELECT * FROM modules ORDER BY module_id");
  return rows;
}

async function getModuleById(moduleId) {
  const [rows] = await pool.execute("SELECT * FROM modules WHERE module_id = ?", [moduleId]);
  return rows[0] || null;
}

async function getModulesByCourse(courseId) {
  const [rows] = await pool.execute(
    "SELECT * FROM modules WHERE course_id = ? ORDER BY module_id", [courseId]
  );
  return rows;
}

async function createModule(data) {
  const { courseId, moduleName, description, plannedHours } = data;
  const [result] = await pool.execute(
    `INSERT INTO modules (course_id, module_name, description, planned_hours)
     VALUES (?, ?, ?, ?)`,
    [courseId, moduleName, description || null, plannedHours]
  );
  return result.insertId;
}

async function updateModule(moduleId, data) {
  const { moduleName, description, plannedHours } = data;
  const [result] = await pool.execute(
    `UPDATE modules SET module_name = ?, description = ?, planned_hours = ?
     WHERE module_id = ?`,
    [moduleName, description || null, plannedHours, moduleId]
  );
  return result.affectedRows;
}

async function updateModuleStatus(moduleId, status) {
  const [result] = await pool.execute(
    "UPDATE modules SET status = ? WHERE module_id = ?", [status, moduleId]
  );
  return result.affectedRows;
}

async function deleteModule(moduleId) {
  const [result] = await pool.execute("DELETE FROM modules WHERE module_id = ?", [moduleId]);
  return result.affectedRows;
}

module.exports = {
  getAllModules, getModuleById, getModulesByCourse, createModule,
  updateModule, updateModuleStatus, deleteModule
};