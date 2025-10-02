const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Role = require("./models/Role");

async function seed() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/login");
    console.log("✅ Connected to DB: login");

    // Xóa dữ liệu cũ
    await User.deleteMany({});
    await Role.deleteMany({});

    // Tạo role mẫu
    const adminRole = new Role({ name: "Admin", description: "Quản trị hệ thống" });
    const userRole = new Role({ name: "User", description: "Người dùng thường" });

    await adminRole.save();
    await userRole.save();
    console.log("✅ Roles inserted");

    // Hash mật khẩu
    const hashPassword = async (plain) => await bcrypt.hash(plain, 10);

    // Tạo user mẫu
    const users = [
      {
        username: "admin",
        password: await hashPassword("123456"),
        email: "admin@gmail.com",
        fullName: "Super Admin",
        role: adminRole._id,
        status: false
      },
      {
        username: "john",
        password: await hashPassword("123456"),
        email: "john@gmail.com",
        fullName: "John Doe",
        role: userRole._id,
        status: false
      },
      {
        username: "jane",
        password: await hashPassword("123456"),
        email: "jane@gmail.com",
        fullName: "Jane Smith",
        role: userRole._id,
        status: false
      }
    ];

    await User.insertMany(users);
    console.log("✅ Users inserted");

    mongoose.disconnect();
  } catch (err) {
    console.error("❌ Seed error:", err);
    mongoose.disconnect();
  }
}

seed();
