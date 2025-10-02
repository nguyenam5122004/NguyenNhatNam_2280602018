const Role = require("../models/Role");

exports.create = async (req, res) => {
  try {
    const role = new Role(req.body);
    await role.save();
    res.json({ success: true, data: role });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const roles = await Role.find({ isDelete: false });
    res.json({ success: true, data: roles });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const role = await Role.findOne({ _id: req.params.id, isDelete: false });
    if (!role) return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, data: role });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const role = await Role.findOneAndUpdate(
      { _id: req.params.id, isDelete: false },
      req.body,
      { new: true }
    );
    if (!role) return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, data: role });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

exports.softDelete = async (req, res) => {
  try {
    const role = await Role.findByIdAndUpdate(req.params.id, { isDelete: true }, { new: true });
    if (!role) return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
