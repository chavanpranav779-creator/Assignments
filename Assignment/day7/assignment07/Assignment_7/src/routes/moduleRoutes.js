const router = require("express").Router();
const c = require("../controllers/moduleController");
const asyncHandler = require("../utils/asyncHandler");

router.get("/", asyncHandler(c.getAllModules));
router.get("/course/:courseId", asyncHandler(c.getModulesByCourse));
router.get("/:moduleId", asyncHandler(c.getModuleById));
router.post("/", asyncHandler(c.createModule));
router.put("/:moduleId", asyncHandler(c.updateModule));
router.patch("/:moduleId/status", asyncHandler(c.updateModuleStatus));
router.delete("/:moduleId", asyncHandler(c.deleteModule));

module.exports = router;