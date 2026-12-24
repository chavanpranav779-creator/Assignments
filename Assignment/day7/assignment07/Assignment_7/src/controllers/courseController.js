const service = require("../services/courseService");

exports.getAllCourses = async (req, res) => res.json(await service.getAllCourses());
exports.getCourseById = async (req, res) => {
  const course = await service.getCourseById(req.params.courseId);
  return course ? res.json(course) : res.status(404).json({ message: "Course not found" });
};
exports.createCourse = async (req, res) => {
  const { courseName, totalPlannedHours } = req.body;
  if (!courseName || totalPlannedHours === undefined) {
    return res.status(400).json({ message: "courseName and totalPlannedHours are required" });
  }
  const courseId = await service.createCourse(req.body);
  res.status(201).json({ message: "Course created", courseId });
};
exports.updateCourse = async (req, res) => {
  const affectedRows = await service.updateCourse(req.params.courseId, req.body);
  res.json({ message: "Course update completed", affectedRows });
};
exports.updateCourseStatus = async (req, res) => {
  const affectedRows = await service.updateCourseStatus(req.params.courseId, req.body.status);
  res.json({ message: "Course status update completed", affectedRows });
};
exports.deleteCourse = async (req, res) => {
  const affectedRows = await service.deleteCourse(req.params.courseId);
  res.json({ message: "Course delete completed", affectedRows });
};
exports.getCoursesByStatus = async (req, res) => res.json(await service.getCoursesByStatus(req.params.status));