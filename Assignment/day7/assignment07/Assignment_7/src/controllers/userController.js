const service = require("../services/userService");

exports.getAllUsers = async (req, res) => res.json(await service.getAllUsers());
exports.getUserById = async (req, res) => {
  const user = await service.getUserById(req.params.userId);
  return user ? res.json(user) : res.status(404).json({ message: "User not found" });
};
exports.getUserByEmail = async (req, res) => {
  const user = await service.getUserByEmail(req.params.email);
  return user ? res.json(user) : res.status(404).json({ message: "User not found" });
};
exports.createUser = async (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password || !role) {
    return res.status(400).json({ message: "name, email, password and role are required" });
  }
  const userId = await service.createUser(req.body);
  res.status(201).json({ message: "User created", userId });
};
exports.updateUser = async (req, res) => {
  const affectedRows = await service.updateUser(req.params.userId, req.body);
  res.json({ message: "User update completed", affectedRows });
};
exports.updateUserStatus = async (req, res) => {
  const affectedRows = await service.updateUserStatus(req.params.userId, req.body.status);
  res.json({ message: "User status update completed", affectedRows });
};
exports.deleteUser = async (req, res) => {
  const affectedRows = await service.deleteUser(req.params.userId);
  res.json({ message: "User delete completed", affectedRows });
};