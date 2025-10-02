const express = require("express");
require("./config/db"); // Kết nối DB

const app = express();
app.use(express.json());

// Routes
const userRouter = require("./routes/user");
const roleRouter = require("./routes/role");

app.use("/api/users", userRouter);
app.use("/api/roles", roleRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
