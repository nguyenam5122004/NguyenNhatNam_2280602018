const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/login")   // đổi testdb -> login
  .then(() => console.log("✅ MongoDB connected to DB: login"))
  .catch(err => console.error("❌ MongoDB error:", err));

module.exports = mongoose;
