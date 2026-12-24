const router = require("express").Router();
const c = require("../controllers/userController");
const asyncHandler = require("../utils/asyncHandler");

router.get("/", asyncHandler(c.getAllUsers));
router.get("/email/:email", asyncHandler(c.getUserByEmail));
router.get("/:userId", asyncHandler(c.getUserById));
router.post("/", asyncHandler(c.createUser));
router.put("/:userId", asyncHandler(c.updateUser));
router.patch("/:userId/status", asyncHandler(c.updateUserStatus));
router.delete("/:userId", asyncHandler(c.deleteUser));

module.exports = router;