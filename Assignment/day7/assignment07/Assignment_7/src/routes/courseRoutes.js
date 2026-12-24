const router = require("express").Router();
const c = require("../controllers/courseController");
const asyncHandler = require("../utils/asyncHandler");

router.get("/", asyncHandler(c.getAllCourses));
router.get("/status/:status", asyncHandler(c.getCoursesByStatus));
router.get("/:courseId", asyncHandler(c.getCourseById));
router.post("/", asyncHandler(c.createCourse));
router.put("/:courseId", asyncHandler(c.updateCourse));
router.patch("/:courseId/status", asyncHandler(c.updateCourseStatus));
router.delete("/:courseId", asyncHandler(c.deleteCourse));

module.exports = router;