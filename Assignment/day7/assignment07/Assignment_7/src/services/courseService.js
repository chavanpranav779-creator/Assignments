const { pool } = require("../config/db");

async function getAllCourses() {
  const [rows] = await pool.query("SELECT * FROM courses ORDER BY course_id");
  return rows;
}

async function getCourseById(courseId) {
  const [rows] = await pool.execute("SELECT * FROM courses WHERE course_id = ?", [courseId]);
  return rows[0] || null;
}

async function createCourse(data) {
  const { courseName, description, startDate, endDate, totalPlannedHours } = data;
  const [result] = await pool.execute(
    `INSERT INTO courses
      (course_name, description, start_date, end_date, total_planned_hours)
     VALUES (?, ?, ?, ?, ?)`,
    [courseName, description || null, startDate || null, endDate || null, totalPlannedHours]
  );
  return result.insertId;
}

async function updateCourse(courseId, data) {
  const { courseName, description, startDate, endDate, totalPlannedHours } = data;
  const [result] = await pool.execute(
    `UPDATE courses SET course_name = ?, description = ?, start_date = ?,
      end_date = ?, total_planned_hours = ? WHERE course_id = ?`,
    [courseName, description || null, startDate || null, endDate || null, totalPlannedHours, courseId]
  );
  return result.affectedRows;
}

async function updateCourseStatus(courseId, status) {
  const [result] = await pool.execute(
    "UPDATE courses SET status = ? WHERE course_id = ?", [status, courseId]
  );
  return result.affectedRows;
}

async function deleteCourse(courseId) {
  const [result] = await pool.execute("DELETE FROM courses WHERE course_id = ?", [courseId]);
  return result.affectedRows;
}

async function getCoursesByStatus(status) {
  const [rows] = await pool.execute("SELECT * FROM courses WHERE status = ? ORDER BY course_id", [status]);
  return rows;
}

module.exports = {
  getAllCourses, getCourseById, createCourse, updateCourse,
  updateCourseStatus, deleteCourse, getCoursesByStatus
};