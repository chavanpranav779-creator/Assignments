const service = require("../services/moduleService");

exports.getAllModules = async (req, res) => res.json(await service.getAllModules());
exports.getModuleById = async (req, res) => {
  const module = await service.getModuleById(req.params.moduleId);
  return module ? res.json(module) : res.status(404).json({ message: "Module not found" });
};
exports.getModulesByCourse = async (req, res) => res.json(await service.getModulesByCourse(req.params.courseId));
exports.createModule = async (req, res) => {
  const { courseId, moduleName, plannedHours } = req.body;
  if (!courseId || !moduleName || plannedHours === undefined) {
    return res.status(400).json({ message: "courseId, moduleName and plannedHours are required" });
  }
  const moduleId = await service.createModule(req.body);
  res.status(201).json({ message: "Module created", moduleId });
};
exports.updateModule = async (req, res) => {
  const affectedRows = await service.updateModule(req.params.moduleId, req.body);
  res.json({ message: "Module update completed", affectedRows });
};
exports.updateModuleStatus = async (req, res) => {
  const affectedRows = await service.updateModuleStatus(req.params.moduleId, req.body.status);
  res.json({ message: "Module status update completed", affectedRows });
};
exports.deleteModule = async (req, res) => {
  const affectedRows = await service.deleteModule(req.params.moduleId);
  res.json({ message: "Module delete completed", affectedRows });
};