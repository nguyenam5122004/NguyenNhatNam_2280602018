const User = require("../models/User");

exports.create = async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.json({ success: true, data: user });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const { q } = req.query;
    let filter = { isDelete: false };
    if (q) {
      filter.$or = [
        { username: new RegExp(q, "i") },
        { fullName: new RegExp(q, "i") }
      ];
    }
    const users = await User.find(filter).populate("role");
    res.json({ success: true, data: users });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const user = await User.findOne({ _id: req.params.id, isDelete: false }).populate("role");
    if (!user) return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getByUsername = async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username, isDelete: false }).populate("role");
    if (!user) return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const user = await User.findOneAndUpdate(
      { _id: req.params.id, isDelete: false },
      req.body,
      { new: true }
    );
    if (!user) return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, data: user });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

exports.softDelete = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { isDelete: true }, { new: true });
    if (!user) return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// POST: truyền email + username -> nếu đúng thì set status=true
exports.activate = async (req, res) => {
  try {
    const { email, username } = req.body;
    const user = await User.findOne({ email, username, isDelete: false });
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    user.status = true;
    await user.save();
    res.json({ success: true, message: "User activated", data: user });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};
